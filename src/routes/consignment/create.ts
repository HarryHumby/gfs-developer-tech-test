import { Request, Response } from "express";
import _ from "lodash";
import { createConsignments } from "../../utils/createConsignments";
import { integrationsMap } from "../../utils/integrations.";
import csv from "csv-parser";

export const create = async (req: Request, res: Response) => {
    const integrationId = req.params.integrationId;

    if (!integrationId) {
        res.status(400).send({
            error: "Missing parameter. Requires integrationId. Please use /consignment/:integrationId endpoint."
        }).end();
    }

    const recognisedIntegration = integrationsMap[integrationId];

    if (!recognisedIntegration) {
        res.status(400).send({
            error: `The integration id provided (${integrationId}) was not recognised.`
        }).end();
    }

    if (recognisedIntegration.contentType !== req.headers["content-type"]) {
        res.status(400).send({
            error: `The content type provided (${req.headers["content-type"]}) does not match the expected content type for this integration (${recognisedIntegration.contentType}).`
        }).end();
    }

    // HH: Ideally we'd be able to type this better, but I guess a csv could be uploaded with any structure.
    const parsedCSV: any[] = [];
    req.pipe(csv())
        .on('data', (data) => parsedCSV.push(data))
        .on('end', async () => {
            if (!parsedCSV.length) {
                res.status(400).send({
                    error: "No data found in the request body."
                }).end();
            }

            try {
                const newConsignments = await createConsignments(recognisedIntegration, parsedCSV);
                res.status(200).send(newConsignments).end();
            } catch (err) {
                // HH: If something goes wrong here, that is probably our fault, so we return 500 and we ask them to contact us to investigate.
                console.error('Error creating consignments:', err);
                res.status(500).send({
                    error: "An error occurred while creating the consignments. Please contact us for support."
                }).end();
            }
        })
        .on('error', (err) => {
            // HH: If parsing fails, it's likely the user's fault (badly formatted CSV), so we return 400 with details.
            console.error('Error parsing CSV:', err);
            res.status(400).send({
                error: "Error parsing CSV data. Please ensure the data is correctly formatted. Full error: " + err.message
            }).end();
        });

}
import _ from "lodash";
import { IIntegration } from "../types/Integration";
import { IConsignment } from "../types/consignment";
import { transformField } from "./transformField";

// HH: Recursively map fields based on the mapping configuration from the integration.
// HH: I dislike the amount of any's in this function, but the idea of this is that the structure could in theory look like anything, and be built to any format,
// so it is hard to type as we want it to be flexible.

const mapField = (row: any, mapping: any): any => {
    if (typeof mapping === "string" || Array.isArray(mapping)) {
        // HH: If mapping is an array, we need to perform a transformation.
        if (Array.isArray(mapping)) {
            const [field, transform] = mapping;
            let value = row[field] as string;
            return transformField(value, transform);
        }
        return row[mapping];
    }
    const result: any = {};
    Object.entries(mapping).forEach(([subKey, subValue]) => {
        result[subKey] = mapField(row, subValue);
    });
    return result;
};

export const createConsignments = async (integration: IIntegration, input: any[]) => {
    const newConsignments: IConsignment[] = input.map((row) => {
        const newConsignment: Partial<IConsignment> = {};
        Object.entries(integration.fieldMappings).forEach(([key, value]) => {
            newConsignment[key as keyof IConsignment] = mapField(row, value);
        });
        return newConsignment as IConsignment;
    });

    return newConsignments;
};

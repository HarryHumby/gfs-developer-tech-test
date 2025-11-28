import _ from "lodash";
import { IIntegration } from "../types/Integration";

// HH: Would store these in MongoDB, and would retrieve them on initialization and probably also create a route that we could hit to trigger refetching
// HH: This allows us to edit integrations and more importantly add new integrations without code changes, assuming we had good coverage with our transformations
const integrations: IIntegration[] = [
    {
        id: "2af5a238-b46b-4417-9208-afefb3311f11",
        name: "Evri",
        contentType: "text/csv",
        fieldMappings: {
            identifiers: {
                id: "Consignment Number"
            },
            dates: {
                shipment: "Shipment Date",
                delivery: "Delivery Date/ Expected Delivery Date"
            },
            status: "Status",
            parcelCount: ["Number of parcels", "parseInt"],
            weight: ["Weight", "RemoveUnits"],
            deliveryType: "Delivery Type",
        }
    },
    {
        id: "ad35d7b2-7b13-44e2-a1e0-266583904636",
        name: "DPD",
        contentType: "text/csv",
        fieldMappings: {
            identifiers: {
                id: "Consignment Number"
            },
            dates: {
                shipment: "Shipment Date",
                delivery: "Delivery Date/ Expected Delivery Date"
            },
            status: "Status",
            parcelCount: ["Number of parcels", "parseInt"],
            weight: ["Weight", "LbsToKgs"],
            deliveryType: "Delivery Type",
        }
    },
    {
        id: "4c38244c-499e-4d21-9d32-d849f8f32c4a",
        name: "Deeply Nested Object",
        contentType: "text/csv",
        fieldMappings: {
            identifiers: {
                id: "Consignment Number"
            },
            data: {
                status: "Status",
                parcelCount: "Number of parcels",
                weight: "Weight",
                deliveryType: "Delivery Type",
            },
            metaData: {
                dates: {
                    shipment: "Shipment Date",
                    delivery: "Delivery Date/ Expected Delivery Date"
                }
            }
        }
    }
]

export const integrationsMap = _.keyBy(integrations, "id");



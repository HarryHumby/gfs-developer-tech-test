export type IIntegration = {
    id: string;
    name: string;
    contentType: string;
    fieldMappings: IFieldMappings | IDeepNestedFieldMappings;
}

// HH: Field mappings can either be a string indicating the CSV column name, or an array where the first string is the CSV column name and the second string is a transformation to apply.
// HH: In the two examples I was provided with, one used lbs and one used kgs for their weights, so I use these transformations to normalise that.
type IFieldMappingValue = string | [column: string, transformation: string];

export type IFieldMappings = {
    identifiers: {
        id: IFieldMappingValue
    }
    dates: {
        shipment: IFieldMappingValue
        delivery: IFieldMappingValue
    }
    status: IFieldMappingValue
    parcelCount: IFieldMappingValue
    weight: IFieldMappingValue
    deliveryType: IFieldMappingValue
}

// HH: Example of a more deeply nested mapping structure if it was ever required, the create consignment is written recursively, so this would work fine.
export type IDeepNestedFieldMappings = {
    identifiers: {
        id: IFieldMappingValue
    }
    data: {
        status: IFieldMappingValue
        parcelCount: IFieldMappingValue
        weight: IFieldMappingValue
        deliveryType: IFieldMappingValue
    }
    metaData: {
        dates: {
            shipment: IFieldMappingValue
            delivery: IFieldMappingValue
        }
    }

}
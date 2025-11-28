export type IConsignment = {
    identifiers: {
        id: string
    }
    dates: {
        shipment: string
        delivery: string
    }
    status: string
    parcelCount: number
    weight: number
    deliveryType: string
}
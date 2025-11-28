import { Request, Response } from "express";

export const get = async (req: Request, res: Response) => {
    res.status(200).send({
        healthy: true,
        version: "1.0.0",
    }).end();
}
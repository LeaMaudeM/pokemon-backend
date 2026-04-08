import express from "express";
import type { Request, Response } from "express";
import * as model from "../models/pokemonModelMongoDb";
const router = express.Router();
const routeRoot = "/";

router.get("/add", addPokemon);
async function addPokemon(request: Request, response: Response): void {
    try{
        const name: string = request.body.name;
        const type: string = request.body.type;
        const pokemon = await model.addPokemon(name, type);

        response.status(200);
        response.send(
            `Pokemon with name ${name} and type ${type} was successfully added to the database.`,
        );
    }
}

export { router, routeRoot };

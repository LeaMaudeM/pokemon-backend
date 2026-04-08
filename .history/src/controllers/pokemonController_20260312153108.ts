import express from "express";
import type { Request, Response } from "express";
import { addPokemon } from "../models/pokemonModelMongoDb";
const router = express.Router();
const routeRoot = "/";

router.get("/add", addPokemonFromURL);
async function addPokemonFromURL(request: Request, response: Response): void {
  const name: string = request.query.name;
  const type: string | undefined = request.query.type;

  await addPokemon();
}

export { router, routeRoot };

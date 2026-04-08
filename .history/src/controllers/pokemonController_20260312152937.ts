import express from "express";
import type { Request, Response } from "express";
import { addPokemon } from "../models/pokemonModelMongoDb";
const router = express.Router();
const routeRoot = "/";

router.get("/add", addPokemonFromURL);
function addPokemonFromURL(request: Request, response: Response): void {
  const name = request.query.name;
  const type = request.query.type;

  const addedPokemon = await addPokemon(name, type);
}

export { router, routeRoot };

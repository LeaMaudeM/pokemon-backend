import express from "express";
import type { Request, Response } from "express";
import * as model from "../models/pokemonModelMongoDb.js";
import { DataBaseError } from "../models/DatabaseError.js";
import { InvalidInputError } from "../models/InvalidInputError.js";
import logger from "../logger.js";

const router = express.Router();
const routeRoot = "/pokemon";

router.post("/add", addPokemon);
async function addPokemon(request: Request, response: Response): Promise<void> {
  try {
    const name: string = request.body.name;
    const type: string = request.body.type;
    await model.addPokemon(name, type);

    response.status(200);
    response.send(
      `Pokemon with name ${name} and type ${type} was successfully added to the database.`,
    );
    return;
  } catch (error: unknown) {
    if (error instanceof DataBaseError) {
      const message =
        "Unexpected error occurred while trying to add a new Pokemon: " +
        error.message;
      logger.error(message);
      throw new DataBaseError(message);
    } else if (error instanceof InvalidInputError) {
      const message2 =
        "Inputs provided for either pokemon's name or type is invalid.";
      logger.info(message2);
      throw new DataBaseError(message2);
    }
  }
}

router.post("/:id", addPokemon);
async function addPokemon(request: Request, response: Response): Promise<void> {
  try {
    const name: string = request.body.name;
    const type: string = request.body.type;
    await model.addPokemon(name, type);

    response.status(200);
    response.send(
      `Pokemon with name ${name} and type ${type} was successfully added to the database.`,
    );
    return;
  } catch (error: unknown) {
    if (error instanceof DataBaseError) {
      const message =
        "Unexpected error occurred while trying to add a new Pokemon: " +
        error.message;
      logger.error(message);
      throw new DataBaseError(message);
    } else if (error instanceof InvalidInputError) {
      const message2 =
        "Inputs provided for either pokemon's name or type is invalid.";
      logger.info(message2);
      throw new DataBaseError(message2);
    }
  }
}

router.get("/single/:name", getSingle);
async function getSingle(request: Request, response: Response) {
  try {
    const name: string = request.params.name as string;
    const pokemon: model.Pokemon = await model.getSinglePokemon(name);

    if (!name) {
      response.status(400);
      response.send(null);
    }

    response.status(200);
    response.send(pokemon);
  } catch (error: unknown) {
    if (error instanceof DataBaseError) {
      const message =
        `Unexpected error occurred while trying to retrieve a single Pokemon (${request.params.name}): ` +
        error.message;
      console.error(message);
      response.status(500);
      throw new DataBaseError(message);
    } else if (error instanceof InvalidInputError) {
      const message2 = "Inputs provided for pokemon name is invalid.";
      console.warn(message2);
      response.status(400);
      throw new InvalidInputError(message2);
    } else {
      console.error(
        "An unexpected error occurred while trying to retrieve a single Pokemon.",
      );
      response.status(500);
      throw new DataBaseError(
        "An unexpected error occurred while trying to retrieve a single Pokemon.",
      );
    }
  }
}

router.get("/all", getAll);
async function getAll(request: Request, response: Response) {
  try {
    const pokemons: model.Pokemon[] = await model.getAllPokemons();

    response.status(200);
    response.send(pokemons);
  } catch (error: unknown) {
    if (error instanceof DataBaseError) {
      const message =
        `Unexpected error occurred while trying to retrieve all Pokemons: ` +
        error.message;
      console.error(message);
      response.status(500);
      throw new DataBaseError(message);
    } else {
      console.error(
        "An unexpected error occurred while trying to retrieve all Pokemons.",
      );
      response.status(500);
      throw new DataBaseError(
        "An unexpected error occurred while trying to retrieve all Pokemons.",
      );
    }
  }
}

export { router, routeRoot };

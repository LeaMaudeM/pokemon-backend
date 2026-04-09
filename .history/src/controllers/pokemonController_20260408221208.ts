import express from "express";
import type { Request, Response } from "express";
import * as model from "../models/pokemonModelMongoDb.js";
import { DataBaseError } from "../models/DatabaseError.js";
import { InvalidInputError } from "../models/InvalidInputError.js";
import logger from "../logger.js";
import { DatabaseError } from "../models/DatabaseError.js";

const router = express.Router();
const routeRoot = "/pokemon";

router.get("/", addPokemon);
async function addPokemon(request: Request, response: Response): Promise<void> {
  try {
    const name: string = request.body.name;
    const type: string = request.body.type;
    await model.addPokemon(name, type);

    response.status(200);
    response.send(
      `Pokemon with name ${name} and type ${type} was successfully added to the database.`,
    );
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

router.get("/pokemons/:name", getSinglePokemon);
async function getSinglePokemon(
  request: Request,
  response: Response,
): Promise<void> {
  try {
    const singlePokemon = await model.getSinglePokemon(
      request.params.name as string,
    );
    response.status(200);
    response.send(singlePokemon);
  } catch (error: unknown) {
    if (error instanceof InvalidInputError) {
      response.status(400);
      response.send("Invalid Input: " + error.message);
    } else if (error instanceof DatabaseError) {
      response.status(500);
      response.send("Database Error: " + error.message);
    } else {
      response.status(500);
      response.send("An unknown error has occurred");
    }
  }
}

export { router, routeRoot };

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
    const imageUrl: string = request.body.imageUrl;
    await model.addPokemon(name, type, imageUrl);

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

router.put("/", updateSingle);
async function updateSingle(
  request: Request,
  response: Response,
): Promise<void> {
  try {
    const oldName: string = request.body.oldName as string;
    const newName: string = request.body.newName as string;
    const oldType: string = request.body.oldType as string;
    const newType: string = request.body.newType as string;

    await model.updateSinglePokemon(oldName, newName, oldType, newType);

    console.info(
      `(PUT /userExperiences/:id) --> Successfully updated user experience with intial ID: ${oldName}, with new ID: ${newName}.`,
    );
    response.status(200);
    response.type("text/plain");
    response.send(
      `User experience with intial ID: ${oldName} was successfully updated from the database with new ID: ${newName}!`,
    );
  } catch (error: unknown) {
    if (error instanceof DataBaseError) {
      console.error(
        `(PUT /userExperiences/:id) --> Database error: ${error.message}.`,
      );
      response.status(500);
      response.send(
        `Unexpected error occurred while trying to update user experience (ID: ${request.params.id}): ${error.message}`,
      );
    } else if (error instanceof InvalidInputError) {
      console.warn(
        `(PUT /userExperiences/:id) --> Invalid input(s) for ID ${request.params.id}: ${error.message}.`,
      );
      response.status(400);
      response.send(
        "Input(s) provided for user experience information are invalid.",
      );
    } else {
      console.error(
        `(PUT /userExperiences/:id) --> Unexpected error for ID ${request.params.id}: ${error}.`,
      );
      response.status(500);
      response.send(
        "Unexpected error occurred while trying to update user experience.",
      );
    }
  }
}

export { router, routeRoot };

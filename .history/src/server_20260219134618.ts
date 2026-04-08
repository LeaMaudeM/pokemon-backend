import { createServer, IncomingMessage, ServerResponse } from "http";
import { MongoError, Db, MongoClient, Collection } from "mongodb";

import * as model from "./models/pokemonModelMongoDb.js";
import { DataBaseError } from "./models/DatabaseError.js";

const port: number = 1339;

const url =
  process.env.URL_PRE + process.env.MONGODB_PWD + process.env.URL_POST;
let initialized = model.initialize("pokemon.db", false, url);

async function handleAddPokemon(name: string, type: string): Promise<string> {
  try {
    const result: model.Pokemon = await model.addPokemon(name, type);
    return `Added Pokemon: ${name} (${type}).\n`;
  } catch (error: unknown) {
    return `Failed to add Pokemon with name ${name} (${type}).`;
  }
}

async function handleFindPokemon(name: string): Promise<string> {
  try {
    const result: model.Pokemon = await model.getSinglePokemon(name);
    return `Found Pokemon with name ${name}.\n`;
  } catch (error: unknown) {
    return `Failed to find Pokemon with name ${name}.\n`;
  }
}

async function handleGetAllPokemons(): Promise<model.Pokemon[]> {
  try {
    const result: model.Pokemon[] = await model.getAllPokemons();
    console.table(result);
    return result;
  } catch (error: unknown) {
    throw new DataBaseError("Database Error: " + error);
  }
}

createServer(async function (
  request: IncomingMessage,
  response: ServerResponse,
): Promise<void> {
  await initialized;
  response.writeHead(200, { "Content-Type": "text/plain" });
  response.write("Adding Pokemons:\n");
  response.write(await handleAddPokemon("Squirtle", "Water"));
  response.write(await handleAddPokemon("Bulbasaur", "Grass"));
  response.write(await handleAddPokemon("Charmander", "Fire"));
  response.write(await handleAddPokemon("Pikachu", "Electric"));
  response.write(await handleAddPokemon("Mewtwo", "Psychic"));

  response.write("\nChecking for existing Pokemons:\n");
  response.write(await handleFindPokemon("Squirtle"));
  response.write(await handleFindPokemon("Pikachu"));
  response.write(await handleFindPokemon("Mewtwo"));

  response.write("\nChecking for non-existing Pokemons:\n");
  response.write(await handleFindPokemon("Lucario"));
  response.write(await handleFindPokemon("Sylveon"));
  response.write(await handleFindPokemon("Charizard"));

  response.write("\nAll Pokemons:\n");
  const pokemons = await handleGetAllPokemons();
  response.write(JSON.stringify(pokemons));

  response.end("\nHello World LeaMaudeM.");
}).listen(port, () => {
  console.log(`Server running at http://localhost:${port}/`);
});

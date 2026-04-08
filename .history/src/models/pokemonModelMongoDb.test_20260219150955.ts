import * as model from "./pokemonModelMongoDb.js";
import { jest } from "@jest/globals";
import { MongoMemoryServer } from "mongodb-memory-server";
let mongod: MongoMemoryServer;

beforeAll(async () => {
  // This will create a new instance of "MongoMemoryServer" and automatically start it
  mongod = await MongoMemoryServer.create();
  console.log("Mock Database started");
});

afterAll(async () => {
  await mongod.stop(); // Stop the MongoMemoryServer
  console.log("Mock Database stopped");
});

const pokemonData: model.Pokemon[] = [
  { name: "Bulbasaur", type: "Grass" },
  { name: "Charmander", type: "Fire" },
  { name: "Squirtle", type: "Water" },
  { name: "Pikachu", type: "Electric" },
  { name: "Pidgeotto", type: "Psychic" },
  { name: "Koffing", type: "Normal" },
];

const generatePokemonData = () => {
  const index = Math.floor(Math.random() * pokemonData.length);
  return pokemonData.slice(index, index + 1)[0];
};

const dbName = "pokemon_db_test";
jest.setTimeout(5000);

beforeEach(async () => {
  try {
    await model.initialize(dbName, true);
  } catch (err: unknown) {
    if (err instanceof Error) {
      console.log(err.message);
    } else {
      console.log("An unknown error occurred.");
    }
  }
});

test("Can add Pokemon to DB", async () => {
  const newPokemon: model.Pokemon | undefined = generatePokemonData();

  if (!newPokemon) {
    throw new Error("Failed to generate Pokemon data for testing.");
  }

  await model.addPokemon(newPokemon.name, newPokemon.type);
  const cursor = await model.getCollection().find();
  const results = await cursor.toArray();
  expect(Array.isArray(results)).toBe(true);
  expect(results.length).toBe(1);
  expect(results[0]!.name.toLowerCase() == newPokemon.name.toLowerCase()).toBe(
    true,
  );
  expect(results[0]!.type.toLowerCase() == newPokemon.type.toLowerCase()).toBe(
    true,
  );
});

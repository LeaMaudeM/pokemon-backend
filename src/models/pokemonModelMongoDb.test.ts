import * as model from "./pokemonModelMongoDb.js";
import { jest } from "@jest/globals";
import { MongoMemoryServer } from "mongodb-memory-server";
import logger from "../logger.js";
let mongod: MongoMemoryServer;

const pokemonData: model.Pokemon[] = [
  {
    name: "Bulbasaur",
    type: "Grass",
    imageUrl:
      "https://img.pokemondb.net/sprites/home/normal/2x/avif/bulbasaur.avif",
  },
  {
    name: "Charmander",
    type: "Fire",
    imageUrl:
      "https://img.pokemondb.net/sprites/home/normal/2x/avif/charmander.avif",
  },
  {
    name: "Squirtle",
    type: "Water",
    imageUrl:
      "http://img.pokemondb.net/sprites/home/normal/2x/avif/squirtle.avif",
  },
  {
    name: "Pikachu",
    type: "Electric",
    imageUrl:
      "https://img.pokemondb.net/sprites/home/normal/2x/avif/pikachu.avif",
  },
  {
    name: "Pidgeotto",
    type: "Psychic",
    imageUrl:
      "https://img.pokemondb.net/sprites/home/normal/2x/avif/pidgeotto.avif",
  },
  {
    name: "Koffing",
    type: "Normal",
    imageUrl:
      "https://img.pokemondb.net/sprites/home/normal/2x/avif/koffing.avif",
  },
];

beforeAll(async () => {
  mongod = await MongoMemoryServer.create();
  logger.info("Mock Database started");
});

afterAll(async () => {
  await mongod.stop();
  logger.info("Mock Database stopped");
});

const generatePokemonData = () => {
  const index = Math.floor(Math.random() * pokemonData.length);
  return pokemonData.slice(index, index + 1)[0];
};

const dbName = "pokemon_db_test";
jest.setTimeout(5000);

afterEach(async () => {
  await model.close();
});

beforeEach(async () => {
  try {
    const url: string = mongod.getUri();
    await model.initialize(dbName, true, url);
  } catch (err: unknown) {
    if (err instanceof Error) {
      logger.error(err.message);
    } else {
      logger.error("An unknown error occurred.");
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

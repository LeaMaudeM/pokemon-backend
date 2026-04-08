import * as model from "./pokemonModelMongoDb.js";
import { jest } from "@jest/globals";

jest.setTimeout(5000);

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

function getCollection(): Collection<model.Pokemon> {
  if (!pokemonsCollection) {
    throw new DatabaseError(
      "Collection is not defined.  Db should have been initialized properly before use.",
    );
  }
  return pokemonsCollection;
}

test("Can add Pokemon to DB", async () => {
  const newPokemon: model.Pokemon = generatePokemonData();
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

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

function getCollection(): Collection<Pokemon> {
  if (!pokemonsCollection) {
    throw new DatabaseError(
      "Collection is not defined.  Db should have been initialized properly before use.",
    );
  }
  return pokemonsCollection;
}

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

test("Add Pokemons Test #1 - Success Cases", async () => {
  const pokemon1: model.Pokemon | undefined = generatePokemonData();
  const pokemon2: model.Pokemon | undefined = generatePokemonData();

  if (pokemon1 === undefined || pokemon2 === undefined) {
    throw new Error("Failed to generate Pokemon data for testing.");
  }

  await model.addPokemon(pokemon1.name, pokemon1.type);
  await model.addPokemon(pokemon2.name, pokemon2.type);

  //   const db_result = await utils.readFromJsonFile(dbFile);

  //   expect(db_result[0].name).toBe(pokemon1.name);
  //   expect(db_result[1].name).toBe(pokemon2.name);

  //   expect(db_result.length).toBe(2);
});

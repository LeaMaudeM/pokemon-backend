import * as model from "./pokemonModelMongoDb.js";
import type { Pokemon } from "./pokemonModelMongoDb.js";

model.Pokemon = [
  { name: "Bulbasaur", type: "Grass" },
  { name: "Charmander", type: "Fire" },
  { name: "Squirtle", type: "Water" },
  { name: "Pikachu", type: "Electric" },
  { name: "Pidgeotto", type: "Psychic" },
  { name: "Koffing", type: "Normal" },
];

generatePokemonData = () => {
  const index = Math.floor(Math.random() * model.Pokemon.length);
  return model.Pokemon.slice(index, index + 1)[0];
};

beforeEach(async () => {
  try {
    await utils.writeToJsonFile(dbFile, []);
    await model.initialize("../data/testPokemonDatabase.json", true);
  } catch (err) {}
});

test("Add Pokemon Test #1 - Success Cases", async () => {
  const pokemon = generatePokemonData();
  await model.addPokemon(pokemon.name, pokemon.type);
  const db_result = await utils.readFromJsonFile(dbFile);

  expect(db_result[0].name).toBe(pokemon.name);
  expect(db_result[0].type).toBe(pokemon.type);
  expect(db_result.length).toBeGreaterThan(0);
});

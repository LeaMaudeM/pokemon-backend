import * as model from "./pokemonModelMongoDb.js";
import type { Pokemon } from "./pokemonModelMongoDb.ts";

generatePokemonData = () => {
  const index = Math.floor(Math.random() * model.Pokemon.length);
  return model.Pokemon.slice(index, index + 1)[0];
};

test("Add Pokemon Test #1 - Success Cases", async () => {
  const pokemon = generatePokemonData();
  await model.addPokemon(pokemon.name, pokemon.type);
  const db_result = await utils.readFromJsonFile(dbFile);

  expect(db_result[0].name).toBe(pokemon.name);
  expect(db_result[0].type).toBe(pokemon.type);
  expect(db_result.length).toBeGreaterThan(0);
});

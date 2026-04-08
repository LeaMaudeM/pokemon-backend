import * as model from "./pokemonModelMongoDb.js";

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

test("Add Pokemon Test #2 - Failing Case With Invalid Name.", async () => {
  const name = "";
  const type = "Grass";

  await expect(model.addPokemon(name, type)).rejects.toThrow();
});

test("Add Pokemon Test #3 - Failing Case With Invalid Type.", async () => {
  const name = "Pikachu";
  const type = "";

  await expect(model.addPokemon(name, type)).rejects.toThrow();
});

test("Add Pokemons Test #4 - Success Cases", async () => {
  const pokemon1: model.Pokemon | undefined = generatePokemonData();
  const pokemon2: model.Pokemon | undefined = generatePokemonData();

  if (pokemon1 === undefined || pokemon2 === undefined) {
    throw new Error("Failed to generate Pokemon data for testing.");
  }

  await model.addPokemon(pokemon1.name, pokemon1.type);
  await model.addPokemon(pokemon2.name, pokemon2.type);

  const db_result = await utils.readFromJsonFile(dbFile);

  expect(db_result[0].name).toBe(pokemon1.name);
  expect(db_result[1].name).toBe(pokemon2.name);

  expect(db_result.length).toBe(2);
});

test("Find Pokemon by Name Test #5 - Success Case", async () => {
  const pokemon = generatePokemonData();
  await model.addPokemon(pokemon.name, pokemon.type);
  const pokemonFound = await model.findByName(pokemon.name);

  expect(pokemonFound.name).toBe(pokemon.name);
});

test("Find Pokemon by Name Test #6 - Failing Case With Invalid Null Name", async () => {
  const name = null;

  await expect(model.findByName(name)).rejects.toThrow();
});

test("Find Pokemon by Name Test #7 - Failing Case With Invalid Empty Name", async () => {
  const name = "";

  await expect(model.findByName(name)).rejects.toThrow();
});

test("Replace Pokemon Test #8 - Success Cases", async () => {
  const pokemon = generatePokemonData();
  const result = await model.replacePokemon(pokemon.name, "Charlie", "Grass");

  expect(result.name).toBe(pokemon.newName);
  expect(result.type).toBe(pokemon.newType);
});

test("Replace Pokemon Test #9 - Failing Case With Invalid Empty Original Name", async () => {
  const pokemon = generatePokemonData();

  await expect(
    model.replacePokemon("", pokemon.name, "Grass"),
  ).rejects.toThrow();
});

test("Replace Pokemon Test #10 - Failing Case With Invalid Empty New Name", async () => {
  const pokemon = generatePokemonData();

  await expect(
    model.replacePokemon(pokemon.name, "", "Grass"),
  ).rejects.toThrow();
});

test("Replace Pokemon Test #11 - Failing Case With Invalid Empty New Type", async () => {
  const pokemon = generatePokemonData();

  await expect(
    model.replacePokemon(pokemon.name, "Charlie", ""),
  ).rejects.toThrow();
});

test("Delete Pokemon Test #12 - Success Case", async () => {
  const pokemon = generatePokemonData();
  await model.addPokemon(pokemon.name, pokemon.type);
  const result = await model.deletePokemon(pokemon.name, pokemon.type);

  expect(result).toBe(true);
});

test("Delete Pokemon Test #13 - Failing Case With Invalid Empty Name", async () => {
  const pokemon = generatePokemonData();
  await model.addPokemon(pokemon.name, pokemon.type);

  await expect(model.deletePokemon("", pokemon.type)).rejects.toThrow();
});

test("Delete Pokemon Test #14 - Failing Case With Invalid Empty Type", async () => {
  const pokemon = generatePokemonData();
  await model.addPokemon(pokemon.name, pokemon.type);

  await expect(model.deletePokemon(pokemon.name, "")).rejects.toThrow();
});

import { MongoError, Db, MongoClient, Collection } from "mongodb";
import type { Document } from "mongodb";
import pino from "pino";
import { isValid2 } from "./validateUtils.js";
import { InvalidInputError } from "./InvalidInputError.js";
import { DataBaseError } from "./DatabaseError.js";

const dbName: string = "pokemon_db";
let client: MongoClient;
let pokemonsCollection: Collection<Pokemon> | undefined;
const streams = [
  {
    stream: process.stdout,
  },
  {
    stream: pino.destination("logs/server-log"),
  },
];
const logger = pino(pino.destination("logs/server-log"));

interface Pokemon {
  name: string;
  type: string;
}

/**
 * Connects up to the online MongoDb database with the name stored in dbName.
 */
async function initialize(
  databaseName: string,
  resetFlag: boolean,
  url: string,
): Promise<void> {
  try {
    client = new MongoClient(url);
    await client.connect();
    logger.info("Connected to MongoDb.");
    const db: Db = client.db(databaseName);
    pokemonsCollection = db.collection<Pokemon>("pokemons");

    let collectionCursor = db.listCollections({ name: "pokemons" });
    let collectionArray = await collectionCursor.toArray();
    if (resetFlag && collectionArray.length > 0) {
      await db.collection("pokemons").drop();
    }
    if (collectionArray.length == 0) {
      const collation = { locale: "en", strength: 1 };
      await db.createCollection("pokemons", { collation: collation });
      logger.info("Collection created.");
    }
    pokemonsCollection = db.collection("pokemons");
  } catch (err) {
    if (err instanceof MongoError) {
      logger.error("MongoDB connection failed:" + err);
    } else if (err instanceof DataBaseError) {
      logger.error("Database Error:" + err);
    } else {
      logger.error("Unexpected error:" + err);
    }
  }
}

async function close() {
  try {
    await client.close();
    console.log("MongoDb connection closed");
  } catch (err: unknown) {
    if (err instanceof Error) console.log(err.message);
    else console.log("Unknown error during beforeEach in unit tests");
  }
}

/**
 * Adds a Pokemon with the provided name and type.
 * @param name
 * @param type
 */
async function addPokemon(name: string, type: string): Promise<Pokemon> {
  if (!isValid2(name, type)) {
    const message: string = `Invalid input -> name: ${name} and/or type: ${type}.`;
    console.log(message);
    throw new InvalidInputError(message);
  }
  if (!pokemonsCollection) {
    throw new DataBaseError(
      "Error in adding new Pokemon: Collection not initialized yet.",
    );
  }
  try {
    const newPokemon: Pokemon = { name: name, type: type };
    let result = await pokemonsCollection.insertOne(newPokemon);
    console.log("ID of new inserted Pokemon: " + result.insertedId);
    return newPokemon;
  } catch (error: unknown) {
    if (error instanceof MongoError) {
      console.log(error.message);
      throw new DataBaseError(error.message);
    } else if (error instanceof Error) {
      const message2 =
        "Unexpected error occurred while trying to add a new Pokemon: " +
        error.message;
      console.log(message2);
      throw new DataBaseError(message2);
    } else {
      const message3 = "Unknown issue caught while trying to add new Pokemon.";
      console.error(message3);
      throw new DataBaseError(message3);
    }
  }
}

async function getSinglePokemon(name: string): Promise<Pokemon> {
  if (!pokemonsCollection) {
    throw new DataBaseError(
      "Error in adding new Pokemon: Collection not initialized yet.",
    );
  }

  try {
    const result = await pokemonsCollection.findOne<Pokemon>({ name: name });

    if (!result) {
      throw new DataBaseError("No match was found, result is null.");
    }

    return result;
  } catch (error: unknown) {
    if (error instanceof MongoError) {
      console.log(error.message);
      throw new DataBaseError(error.message);
    } else if (error instanceof Error) {
      const message2 =
        "Unexpected error occurred while trying to find Pokemon: " +
        error.message;
      console.log(message2);
      throw new DataBaseError(message2);
    } else {
      const message3 = "Unknown issue caught while trying to find Pokemon.";
      console.error(message3);
      throw new DataBaseError(message3);
    }
  }
}

async function getAllPokemons(): Promise<Pokemon[]> {
  if (!pokemonsCollection) {
    throw new DataBaseError(
      "Error in adding new Pokemon: Collection not initialized yet.",
    );
  }

  try {
    const cursor = await pokemonsCollection.find<Pokemon>({});
    const pokemonArray: Pokemon[] = await cursor.toArray();
    return pokemonArray;
  } catch (error: unknown) {
    if (error instanceof MongoError) {
      console.log(error.message);
      throw new DataBaseError(error.message);
    } else if (error instanceof Error) {
      const message2 =
        "Unexpected error occurred while trying to find Pokemon: " +
        error.message;
      console.log(message2);
      throw new DataBaseError(message2);
    } else {
      const message3 = "Unknown issue caught while trying to find Pokemon.";
      console.error(message3);
      throw new DataBaseError(message3);
    }
  }
}

function getCollection(): Collection<Pokemon> {
  if (!pokemonsCollection) {
    throw new DataBaseError(
      "Collection is not defined.  Db should have been initialized properly before use.",
    );
  }
  return pokemonsCollection;
}

export {
  initialize,
  addPokemon,
  getSinglePokemon,
  getAllPokemons,
  getCollection,
  close,
};
export type { Pokemon };

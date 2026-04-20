import { MongoError, Db, MongoClient, Collection } from "mongodb";
import { isValid2 } from "./validateUtils.js";
import { InvalidInputError } from "./InvalidInputError.js";
import { DataBaseError } from "./DatabaseError.js";
import logger from "../logger.js";

let client: MongoClient;
let pokemonsCollection: Collection<Pokemon> | undefined;

interface Pokemon {
  name: string;
  type: string;
  imageUrl: string;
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
    logger.debug("Currently debugging...");
    logger.trace("Currently tracing...");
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
    logger.info("MongoDb connection closed");
  } catch (err: unknown) {
    if (err instanceof Error) logger.error(err.message);
    else logger.error("Unknown error during beforeEach in unit tests");
  }
}

/**
 * Adds a Pokemon with the provided name and type.
 * @param name
 * @param type
 * @param imageUrl
 */
async function addPokemon(
  name: string,
  type: string,
  imageUrl?: string,
): Promise<Pokemon> {
  if (!isValid2(name, type)) {
    const message: string = `Invalid input -> name: ${name} and/or type: ${type}.`;
    logger.error(message);
    throw new InvalidInputError(message);
  }
  if (!pokemonsCollection) {
    throw new DataBaseError(
      "Error in adding new Pokemon: Collection not initialized yet.",
    );
  }
  try {
    const newPokemon: Pokemon = {
      name: name,
      type: type,
      imageUrl: imageUrl ?? "",
    };
    let result = await pokemonsCollection.insertOne(newPokemon);
    logger.info("ID of new inserted Pokemon: " + result.insertedId);
    return newPokemon;
  } catch (error: unknown) {
    if (error instanceof MongoError) {
      logger.error(error.message);
      throw new DataBaseError(error.message);
    } else if (error instanceof Error) {
      const message2 =
        "Unexpected error occurred while trying to add a new Pokemon: " +
        error.message;
      logger.error(message2);
      throw new DataBaseError(message2);
    } else {
      const message3 = "Unknown issue caught while trying to add new Pokemon.";
      logger.error(message3);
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
      logger.error(error.message);
      throw new DataBaseError(error.message);
    } else if (error instanceof Error) {
      const message2 =
        "Unexpected error occurred while trying to find Pokemon: " +
        error.message;
      logger.error(message2);
      throw new DataBaseError(message2);
    } else {
      const message3 = "Unknown issue caught while trying to find Pokemon.";
      logger.error(message3);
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
      logger.error(error.message);
      throw new DataBaseError(error.message);
    } else if (error instanceof Error) {
      const message2 =
        "Unexpected error occurred while trying to find Pokemon: " +
        error.message;
      logger.error(message2);
      throw new DataBaseError(message2);
    } else {
      const message3 = "Unknown issue caught while trying to find Pokemon.";
      logger.error(message3);
      throw new DataBaseError(message3);
    }
  }
}

async function updateSinglePokemon(
  old_name: string,
  new_name: string,
  old_type: string,
  new_type: string,
): Promise<Pokemon> {
  if (!pokemonsCollection) {
    throw new DataBaseError(
      "Error in updating user experience; collection not initialized yet.",
    );
  }

  try {
    const result = await pokemonsCollection.updateOne(
      { name: old_name, type: old_type },
      { $set: { name: new_name, type: new_type } },
    );
    if (result.matchedCount === 0) {
      throw new InvalidInputError(
        "No match found for the given old_name and old_type, update failed.",
      );
    }
    console.log("Update operation successful.");
    return await getSinglePokemon(new_name);
  } catch (error) {
    if (error instanceof MongoError) {
      console.log(error.message);
      throw new DataBaseError(error.message);
    } else if (error instanceof Error) {
      const message =
        "Unexpected error occurred while trying to update user experience: " +
        error.message;
      console.log(message);
      throw new DataBaseError(message);
    } else {
      const message =
        "Unknown issue caught while trying to update user experience.";
      console.error(message);
      throw new DataBaseError(message);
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
  updateSinglePokemon,
  getCollection,
  close,
};
export type { Pokemon };

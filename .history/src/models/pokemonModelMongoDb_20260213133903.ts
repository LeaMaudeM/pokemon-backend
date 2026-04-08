import { MongoError, Db, MongoClient, Collection } from "mongodb";
import type { Document } from "mongodb";
import { isValid2 } from "./validateUtils.js";

const dbName: string = "pokemon_db";
let client: MongoClient;
let pokemonsCollection: Collection<Document> | undefined;

/**
 * Connects up to the online MongoDb database with the name stored in dbName.
 */

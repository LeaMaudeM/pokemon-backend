import { createServer, IncomingMessage, ServerResponse } from "http";
import * as model from "./models/pokemonModelMongoDb.js";
import type { Pokemon } from "./models/pokemonModelMongoDb.js";

const port: number = 1339;
let initialized = model.initialize();

async function handleAddPokemon(name: string, type: string): Promise<string> {
  try {
    const result: model.Pokemon = await model.addPokemon(name, type);
    return `Added Pokemon: ${name} (${type})\n`;
  } catch (error: unknown) {
    return `Failed to add Pokemon with name ${name} (${type})`;
  }
}

async function handleFindPokemon(name: string): Promise<Pokemon> {
  try {
    const result: model.Pokemon = await model.addPokemon(name, type);
    return `Added Pokemon: ${name} (${type})\n`;
  } catch (error: unknown) {
    return `Failed to add Pokemon with name ${name} (${type})`;
  }
}

createServer(async function (
  request: IncomingMessage,
  response: ServerResponse,
): Promise<void> {
  await initialized;
  response.writeHead(200, { "Content-Type": "text/plain" });
  response.write(await handleAddPokemon("Squirtle", "Grass"));
  response.end("Hello World LeaMaudeM.");
}).listen(port, () => {
  console.log(`Server running at http://localhost:${port}/`);
});

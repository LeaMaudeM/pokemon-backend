import { createServer, IncomingMessage, ServerResponse } from "http";
const port: number = 1339;

createServer(async function (request: IncomingMessage, response: ServerResponse))
import express from "express";
import type { Request, Response } from "express";
const router = express.Router();
const routeRoot = "/";

router.get("/add", addPokemon);
function addPokemon(request: Request, response: Response): void {
  response.status(200);
  response.send("Hello there! Welcome here!");
}

export { router, routeRoot };

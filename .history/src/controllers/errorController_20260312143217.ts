import express from "express";
import type { Request, Response } from "express";
const router = express.Router();
const routeRoot = "/";

router.get("/", handleError);
function handleError(request: Request, response: Response): void {
  response.status(200);
  response.send("Welcome.");
}

export { router, routeRoot };

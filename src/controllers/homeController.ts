import express from "express";
import type { Request, Response } from "express";
const router = express.Router();
const routeRoot = "/";

router.get("/", showHome);
function showHome(request: Request, response: Response): void {
  response.cookie('name', 'Lea', { maxAge: 60000, httpOnly: true });
  response.cookie('username', 'LeaMaudeM', { expires: new Date(Date.now() + 120000) });

  const name = request.cookies.name;
  const username = request.cookies.username;

  console.log(`The name of the website's user is: ${name} and their username is ${username}.`)

  response.status(200);
  response.send("Hello there! Welcome here!");
}

export { router, routeRoot };

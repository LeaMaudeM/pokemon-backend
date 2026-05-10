import express from "express";
import expressListEndpoints from "express-list-endpoints";
import expressListRoutes from "express-list-routes";
import cookieParser from "cookie-parser";
import { pinoHttp } from "pino-http";
import logger from "./logger.js";
import bodyParser from "body-parser";
import cors from "cors";

const app = express();
app.use(cookieParser());
const httpLogger = pinoHttp({
  logger: logger,
});
app.use(httpLogger);

const controllers: string[] = [
  "homeController.js",
  "pokemonController.js",
  "errorController.js",
];

app.use(cors());
app.use(express.json());
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

async function registerControllers() {
  for (const controllerName of controllers) {
    try {
      const controllerRoutes = await import(`./controllers/${controllerName}`);
      if (
        controllerRoutes &&
        controllerRoutes.routeRoot &&
        controllerRoutes.router
      ) {
        app.use(controllerRoutes.routeRoot, controllerRoutes.router);
      } else {
        throw new Error(`Invalid controller format: ${controllerName}`);
      }
    } catch (error) {
      logger.error(error);
      throw error;
    }
  }
}

await registerControllers();
logger.info(expressListEndpoints(app));
expressListRoutes(app, { prefix: "/" });

export default app;

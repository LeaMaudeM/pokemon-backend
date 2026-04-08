import * as model from "./models/pokemonModelMongoDb.js";
import app from "./app.js";
import logger from "./logger.js";

const port: number = 1339;
const url = `${process.env.URL_PRE}${process.env.MONGODB_PWD}${process.env.URL_POST}`;

model
  .initialize("pokemon_db", false, url)
  .then(() => {
    app.listen(port, () => {
      logger.info(`Server running at http://localhost:${port}/`);
    });
  })
  .catch((error: Error) => {
    logger.error("Error initializing the database:" + error);
  });

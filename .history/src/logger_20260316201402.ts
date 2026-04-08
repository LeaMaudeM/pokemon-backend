import pino from "pino";

const streams = [
  {
    level: "trace",
    stream: process.stdout,
  },
  {
    stream: pino.destination("logs/server-log"),
  },
];
const logger = pino({ level: "debug" }, pino.multistream(streams));

export default logger;

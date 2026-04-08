import pino from "pino";

const minimum_log_level = "debug";
const streams = [
  {
    level: "trace",
    stream: process.stdout,
  },
  {
    level: "trace",
    stream: pino.destination("logs/server-log"),
  },
];
const logger = pino({ level: "info" }, pino.multistream(streams));

export default logger;

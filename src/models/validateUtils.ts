import validator from "validator";
import { InvalidInputError } from "./InvalidInputError.js";

const allowedTypes: string[] = [
  "Normal",
  "Grass",
  "Fire",
  "Water",
  "Electric",
  "Psychic",
];

/**
 * Checks to see if the given name is a non-empty string only containing letters and the given type is one of the 6 valid types.
 * @param {string} name
 * @param {string} type
 * @returns {boolean} True if valid, false otherwise.
 * @throws {InvalidInputError} if name or type is invalid.
 */
function isValid2(name: string, type: string) {
  if (!name) {
    throw new InvalidInputError("The pokemon's name cannot be empty.");
  }

  if (!validator.isAlpha(name)) {
    throw new InvalidInputError("The pokemon's name is not valid.");
  }

  if (!allowedTypes.includes(type)) {
    throw new InvalidInputError("The pokemon's type is not valid.");
  }

  return true;
}

export { isValid2 };

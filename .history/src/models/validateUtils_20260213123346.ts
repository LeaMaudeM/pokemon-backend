import validator from "validator";
import { InvalidInputError } from "./InvalidInputError.js";

const allowedTypes: Array[string] = [
  "Normal",
  "Grass",
  "Fire",
  "Water",
  "Electric",
  "Psychic",
];

/**
 * Validates the Pokemon details using the second method.
 * @param {string} name
 * @param {string} type
 * @returns {boolean} True if valid, false otherwise.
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

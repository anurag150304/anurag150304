import path from 'path';
import { fileURLToPath } from 'url';
import { readJsonFile } from './utils.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.join(__dirname, '..', 'data');

/**
 * Merges all JSON files from data/ directory into a unified object.
 * @returns {object} Merged data dictionary
 */
export function mergeData() {
  const experience = readJsonFile(path.join(DATA_DIR, 'experience.json')) || [];
  const profile = readJsonFile(path.join(DATA_DIR, 'profile.json')) || {};
  const skills = readJsonFile(path.join(DATA_DIR, 'skills.json')) || {};
  const social = readJsonFile(path.join(DATA_DIR, 'social.json')) || {};

  return {
    experience,
    profile,
    skills,
    social,
  };
}

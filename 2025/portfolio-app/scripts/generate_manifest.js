import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Directories
// The script is in /portfolio-app/scripts/
// We want to scan the parent of /portfolio-app/ -> ../../
const PROJECT_ROOT = path.resolve(__dirname, '../../');
const OUTPUT_FILE = path.resolve(__dirname, '../src/data/challenges.json');
const OUTPUT_DIR = path.dirname(OUTPUT_FILE);

console.log(`Scanning for exercises in: ${PROJECT_ROOT}`);

// Helper to read file if exists, else null
const readFile = (filePath) => {
    try {
        if (fs.existsSync(filePath)) {
            return fs.readFileSync(filePath, 'utf-8');
        }
    } catch (e) {
        console.warn(`Error reading ${filePath}:`, e.message);
    }
    return null;
};

// Scan for files starting with a number
const files = fs.readdirSync(PROJECT_ROOT);
const exercises = new Map();

files.forEach(file => {
    // Match files named like "1.py", "1.md", "10.txt"
    const match = file.match(/^(\d+)\.(py|md|txt)$/);
    if (match) {
        const id = parseInt(match[1]);
        const ext = match[2];
        const fullPath = path.join(PROJECT_ROOT, file);

        if (!exercises.has(id)) {
            exercises.set(id, { id, title: `Exercise ${id}`, files: {} });
        }

        const exercise = exercises.get(id);
        const content = readFile(fullPath);

        if (content !== null) {
            exercise.files[ext] = content;
        }
    }
});

// Convert map to sorted array
const challenges = Array.from(exercises.values())
    .filter(ex => ex.files.py || ex.files.md) // Must have at least code or readme
    .sort((a, b) => a.id - b.id);

// Ensure output dir exists
if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

fs.writeFileSync(OUTPUT_FILE, JSON.stringify(challenges, null, 2));

console.log(`Generated manifest with ${challenges.length} challenges at ${OUTPUT_FILE}`);

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function main() {
  const dataDir = path.join(__dirname, '../src/data');
  const files = fs.readdirSync(dataDir).filter(f => f.startsWith('chapter') && f.endsWith('.json'));
  
  const index = [];
  
  for (const file of files) {
    if (file === 'chapters_index.json') continue;
    const numMatch = file.match(/chapter(\d+)\.json/);
    if (!numMatch) continue;
    const num = parseInt(numMatch[1], 10);
    
    const data = JSON.parse(fs.readFileSync(path.join(dataDir, file), 'utf-8'));
    const wordCount = data.text ? data.text.split(/\s+/).length : 0;
    
    let title = data.title || `Chapter ${num}`;
    // Remove "Chapter X: " prefix from title if it exists to make it cleaner, or keep it.
    // Actually, keeping what is in the JSON is safest.
    
    index.push({
      id: num,
      title: title,
      status: 'ready',
      wordCount: wordCount
    });
  }
  
  index.sort((a, b) => a.id - b.id);
  
  fs.writeFileSync(path.join(dataDir, 'chapters_index.json'), JSON.stringify(index, null, 2));
  console.log('Built chapters_index.json');
}

main();

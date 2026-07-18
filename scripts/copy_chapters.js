import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function main() {
  const sourceDir = path.join(__dirname, '../../книга/public/content/en');
  const targetDir = path.join(__dirname, '../src/data');
  
  if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
  }

  const files = fs.readdirSync(sourceDir).filter(f => f.startsWith('chapter-') && f.endsWith('.json'));
  
  files.sort((a, b) => {
    const numA = parseInt(a.replace('chapter-', '').replace('.json', ''));
    const numB = parseInt(b.replace('chapter-', '').replace('.json', ''));
    return numA - numB;
  });

  for (const file of files) {
    const num = file.replace('chapter-', '').replace('.json', '');
    const sourcePath = path.join(sourceDir, file);
    const targetPath = path.join(targetDir, `chapter${num}.json`);
    
    // We skip chapter 1 because I already manually created a rich dictionary for it
    if (num === '1') {
      console.log('Skipping chapter 1 (already has rich dictionary)');
      continue;
    }
    
    const rawData = JSON.parse(fs.readFileSync(sourcePath, 'utf-8'));
    
    // Convert format from { paragraphs: [] } to { text: "..." }
    const outData = {
      title: rawData.title || `Chapter ${num}`,
      text: (rawData.paragraphs || []).join('\n\n'),
      dictionary: {} // Empty dictionary, will use API fallback
    };
    
    fs.writeFileSync(targetPath, JSON.stringify(outData, null, 2));
    console.log(`Copied and converted Chapter ${num}`);
  }
  
  console.log('Successfully copied all chapters!');
}

main().catch(console.error);

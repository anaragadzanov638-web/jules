import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import OpenAI from 'openai';
import dotenv from 'dotenv';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load env from the project and from the Book folder
dotenv.config({ path: path.join(__dirname, '../../книга/.env') });

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

async function processChunk(chunkText) {
  const systemPrompt = `You are an expert English teacher. 
You will receive a complex English text. 
1. Rewrite it to an adapted A2-B1 English level.
2. Extract ALL unique words and phrases (articles+nouns like "the world", "a man", verbs like "screamed", phrases like "broken reality") from your A2-B1 English text.
3. For each extracted word/phrase, provide the literal Russian translation and Cyrillic transcription.

Output strictly in the following JSON format:
{
  "text": "Adapted paragraph 1.\\n\\nAdapted paragraph 2...",
  "dictionary": {
    "the world": {
      "translation": "мир",
      "transcription": "[зэ уорлд]"
    },
    "a sound": {
      "translation": "звук",
      "transcription": "[э саунд]"
    }
  }
}`;

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: `Text:\n${chunkText}` }
      ]
    });

    const rawJson = completion.choices[0].message.content;
    return JSON.parse(rawJson);
  } catch (e) {
    console.error("Error processing chunk", e);
    return { text: "", dictionary: {} };
  }
}

async function processChapter(inputFile, outputFile) {
  console.log(`Processing ${inputFile}...`);
  if (!fs.existsSync(inputFile)) return;

  const rawJson = JSON.parse(fs.readFileSync(inputFile, 'utf-8'));
  const bodyLines = rawJson.paragraphs || [];
  
  // We'll process all paragraphs
  const chunks = [];
  for (let i = 0; i < bodyLines.length; i += 5) {
    chunks.push(bodyLines.slice(i, i + 5).join('\n\n'));
  }
  
  let fullText = [];
  let fullDictionary = {};

  console.log(`Translating ${chunks.length} chunks...`);
  
  for (let i = 0; i < chunks.length; i++) {
    console.log(`Chunk ${i+1}/${chunks.length}...`);
    const res = await processChunk(chunks[i]);
    if (res.text) {
      fullText.push(res.text);
    }
    if (res.dictionary) {
      for (const [key, val] of Object.entries(res.dictionary)) {
        fullDictionary[key.toLowerCase()] = {
          translation: val.translation,
          explanation: val.transcription,
          transcription: val.transcription
        };
      }
    }
  }

  const finalOutput = {
    title: rawJson.title,
    text: fullText.join('\n\n'),
    dictionary: fullDictionary
  };

  fs.writeFileSync(outputFile, JSON.stringify(finalOutput, null, 2));
  console.log(`Saved ${outputFile}`);
}

async function main() {
  const chaptersDir = path.join(__dirname, '../../книга/public/content/en');
  const outDir = path.join(__dirname, '../src/data');
  
  if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true });
  }

  // Get all chapter files
  let files = fs.readdirSync(chaptersDir).filter(f => f.startsWith('chapter-') && f.endsWith('.json'));
  
  // Only process 1, 26, 27 for this session
  files = files.filter(f => f === 'chapter-1.json' || f === 'chapter-26.json' || f === 'chapter-27.json');

  // Sort them numerically
  files.sort((a, b) => {
    const numA = parseInt(a.replace('chapter-', '').replace('.json', ''));
    const numB = parseInt(b.replace('chapter-', '').replace('.json', ''));
    return numA - numB;
  });

  console.log(`Found ${files.length} chapters.`);

  for (const file of files) {
    const num = file.replace('chapter-', '').replace('.json', '');
    await processChapter(
      path.join(chaptersDir, file),
      path.join(outDir, `chapter${num}.json`)
    );
  }
  
  console.log('Done generating all chapters!');
}

main().catch(console.error);

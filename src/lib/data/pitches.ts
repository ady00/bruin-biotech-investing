import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

export interface StockPitch {
  id: string;
  company: string;
  ticker: string;
  thesis: 'Long' | 'Short' | 'Hold';
  date: string;
  author: string;
  summary: string;
  pdfUrl: string;
  // Optional details from the memo. With price and scenarios, the Work page draws the chart.
  analysts?: string;
  focus?: string;
  price?: number; // share price in the memo
  target?: number;
  scenarios: Scenario[];
}

export interface Scenario {
  name: string;
  probability: number; // percent
  price: number; // dollars, 12 months out
}

const pitchesDirectory = path.join(process.cwd(), 'content/pitches');

export function getAllPitches(): StockPitch[] {
  // Check if directory exists
  if (!fs.existsSync(pitchesDirectory)) {
    return [];
  }

  const fileNames = fs.readdirSync(pitchesDirectory);
  const pitches = fileNames
    .filter((fileName) => fileName.endsWith('.md'))
    .map((fileName, index) => {
      const fullPath = path.join(pitchesDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, 'utf8');
      const { data, content } = matter(fileContents);

      return {
        id: String(index + 1),
        company: data.company || '',
        ticker: data.ticker || '',
        thesis: data.thesis as 'Long' | 'Short' | 'Hold',
        date: data.date || '',
        author: data.author || '',
        summary: content.trim(),
        pdfUrl: data.pdfUrl || '',
        analysts: data.analysts || undefined,
        focus: data.focus || undefined,
        price: Number(data.price) || undefined,
        target: Number(data.target) || undefined,
        scenarios: Array.isArray(data.scenarios) ? data.scenarios : [],
      };
    });

  // Sort by date (most recent first)
  return pitches.sort((a, b) => {
    const dateA = new Date(a.date);
    const dateB = new Date(b.date);
    return dateB.getTime() - dateA.getTime();
  });
}

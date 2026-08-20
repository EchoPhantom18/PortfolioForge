import mammoth from 'mammoth';

export interface ExtractedTextResult {
  text: string;
  charCount: number;
  wordCount: number;
  format: 'pdf' | 'docx' | 'txt' | 'raw';
}

export async function extractTextFromFile(
  buffer: Buffer,
  filename: string,
  mimeType?: string
): Promise<ExtractedTextResult> {
  const lowerName = filename.toLowerCase();
  let text = '';
  let format: ExtractedTextResult['format'] = 'raw';

  try {
    if (lowerName.endsWith('.pdf') || mimeType === 'application/pdf') {
      format = 'pdf';
      // First try native pure-JS PDF stream parser (zero external binary/fs dependencies)
      text = parsePdfTextNative(buffer);

      // If native stream extraction yielded very little text, try pdf-parse safely
      if (!text || text.trim().length < 30) {
        try {
          // eslint-disable-next-line @typescript-eslint/no-var-requires
          const pdfParse = require('pdf-parse');
          const pdfData = await pdfParse(buffer);
          if (pdfData && pdfData.text) {
            text = pdfData.text;
          }
        } catch (pdfErr) {
          console.warn('pdf-parse fallback skipped:', pdfErr);
        }
      }
    } else if (
      lowerName.endsWith('.docx') ||
      mimeType === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    ) {
      format = 'docx';
      try {
        const docxResult = await mammoth.extractRawText({ buffer });
        text = docxResult?.value || '';
      } catch (docxErr) {
        console.warn('DOCX extraction fallback active:', docxErr);
        text = buffer.toString('utf-8').replace(/[^\x20-\x7E\n\r\t]/g, ' ');
      }
    } else {
      format = 'txt';
      text = buffer.toString('utf-8');
    }
  } catch (globalErr) {
    console.error('Global file extraction error:', globalErr);
    text = buffer.toString('utf-8').replace(/[^\x20-\x7E\n\r\t]/g, ' ');
  }

  // Clean & normalize whitespace
  const sanitizedText = text
    .replace(/\r\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

  const words = sanitizedText ? sanitizedText.split(/\s+/).filter(Boolean) : [];

  return {
    text: sanitizedText,
    charCount: sanitizedText.length,
    wordCount: words.length,
    format,
  };
}

function parsePdfTextNative(buffer: Buffer): string {
  try {
    const content = buffer.toString('latin1');
    const textBlocks: string[] = [];

    // Match text stream blocks between BT (Begin Text) and ET (End Text)
    const btEtRegex = /BT[\s\S]*?ET/g;
    let match;

    while ((match = btEtRegex.exec(content)) !== null) {
      const block = match[0];

      // Extract text from (text) Tj operators
      const tjRegex = /\(([^()]*)\)\s*Tj/g;
      let tjMatch;
      while ((tjMatch = tjRegex.exec(block)) !== null) {
        if (tjMatch[1]) {
          textBlocks.push(cleanPdfString(tjMatch[1]));
        }
      }

      // Extract text from [(text1) (text2)] TJ array operators
      const arrayTjRegex = /\[\s*((?:\([^()]*\)\s*|-?\d+\s*)+)\]\s*TJ/g;
      let arrayMatch;
      while ((arrayMatch = arrayTjRegex.exec(block)) !== null) {
        const inner = arrayMatch[1];
        const strRegex = /\(([^()]*)\)/g;
        let strMatch;
        while ((strMatch = strRegex.exec(inner)) !== null) {
          if (strMatch[1]) {
            textBlocks.push(cleanPdfString(strMatch[1]));
          }
        }
      }
    }

    if (textBlocks.length > 0) {
      return textBlocks.join(' ');
    }

    // Fallback: match readable text inside parentheses (PDF string literals)
    const allStrings = content.match(/\(([^()]{3,})\)/g);
    if (allStrings && allStrings.length > 0) {
      return allStrings
        .map((s) => cleanPdfString(s.slice(1, -1)))
        .filter((s) => s.length > 2 && !s.startsWith('/') && !s.startsWith('Font'))
        .join(' ');
    }
  } catch (e) {
    console.warn('Native PDF text parsing exception:', e);
  }

  return buffer.toString('utf-8').replace(/[^\x20-\x7E\n\r\t]/g, ' ');
}

function cleanPdfString(str: string): string {
  return str
    .replace(/\\([()\\])/g, '$1')
    .replace(/\\n/g, '\n')
    .replace(/\\r/g, '\r')
    .replace(/\\t/g, '\t')
    .replace(/[^\x20-\x7E\n\r\t]/g, ' ');
}

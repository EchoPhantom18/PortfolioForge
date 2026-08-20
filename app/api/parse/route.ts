import { NextRequest, NextResponse } from 'next/server';
import { extractTextFromFile } from '@/lib/parser';
import { parseResumeWithAI } from '@/lib/ai-service';

export async function POST(req: NextRequest) {
  try {
    const contentType = req.headers.get('content-type') || '';

    let rawText = '';
    let filename = 'resume.txt';
    let mimeType = 'text/plain';

    if (contentType.includes('multipart/form-data')) {
      let formData;
      try {
        formData = await req.formData();
      } catch (err) {
        return NextResponse.json({ success: false, error: 'Failed to read form upload data.' }, { status: 400 });
      }

      const file = formData.get('file') as File | null;
      const textParam = formData.get('rawText') as string | null;

      if (file) {
        filename = file.name || 'resume';
        mimeType = file.type || '';

        // Validate size (max 10MB)
        if (file.size > 10 * 1024 * 1024) {
          return NextResponse.json(
            { success: false, error: 'File size exceeds 10MB limit. Please upload a smaller file.' },
            { status: 400 }
          );
        }

        try {
          const arrayBuffer = await file.arrayBuffer();
          const buffer = Buffer.from(arrayBuffer);
          const extraction = await extractTextFromFile(buffer, filename, mimeType);
          rawText = extraction.text;
        } catch (extractErr) {
          console.warn('Extraction wrapper error:', extractErr);
          rawText = '';
        }
      } else if (textParam) {
        rawText = textParam;
      } else {
        return NextResponse.json(
          { success: false, error: 'No resume file or text content provided.' },
          { status: 400 }
        );
      }
    } else {
      try {
        const body = await req.json();
        rawText = body.rawText || '';
      } catch {
        rawText = '';
      }
    }

    // If text extraction yielded minimal text
    if (!rawText || rawText.trim().length < 15) {
      return NextResponse.json(
        {
          success: false,
          error: 'Could not extract readable text from this file. It may be scanned or image-based. Please try another PDF/DOCX or switch to the "Paste Resume Text" tab.',
        },
        { status: 400 }
      );
    }

    // Call AI or Heuristic structuring engine
    const resumeData = await parseResumeWithAI(rawText);

    return NextResponse.json({
      success: true,
      data: resumeData,
      meta: {
        rawTextLength: rawText.length,
        filename,
      },
    });
  } catch (error: any) {
    console.error('Error in /api/parse API route:', error);
    return NextResponse.json(
      {
        success: false,
        error: error?.message || 'An error occurred while processing your resume. Please try again or paste text manually.',
      },
      { status: 400 }
    );
  }
}

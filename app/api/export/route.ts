import { NextRequest, NextResponse } from 'next/server';
import { ResumeDataSchema } from '@/lib/schema';
import { createPortfolioZip } from '@/lib/export-html';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { data, theme = 'minimal' } = body;

    if (!data) {
      return NextResponse.json({ success: false, error: 'No data provided for export.' }, { status: 400 });
    }

    const validatedData = ResumeDataSchema.parse(data);
    const zipBuffer = await createPortfolioZip(validatedData, theme);

    const filename = `${validatedData.personalInfo.fullName.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'dossier'}-portfolio.zip`;

    return new NextResponse(zipBuffer as unknown as BodyInit, {
      status: 200,
      headers: {
        'Content-Type': 'application/zip',
        'Content-Disposition': `attachment; filename="${filename}"`,
      },
    });
  } catch (error: any) {
    console.error('Error generating export ZIP:', error);
    return NextResponse.json(
      { success: false, error: error?.message || 'Failed to generate ZIP export.' },
      { status: 500 }
    );
  }
}

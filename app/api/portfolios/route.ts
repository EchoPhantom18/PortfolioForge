import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { ResumeDataSchema } from '@/lib/schema';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { data, theme = 'minimal', name, title } = body;

    if (!data) {
      return NextResponse.json({ success: false, error: 'Missing portfolio data.' }, { status: 400 });
    }

    // Validate data server-side
    const validatedData = ResumeDataSchema.parse(data);

    const fullName = validatedData.personalInfo.fullName || name || 'Anonymous';
    const headline = validatedData.personalInfo.headline || title || 'Portfolio';

    // Generate clean unique slug: e.g. "jane-doe-x8k2"
    const baseSlug = fullName
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'portfolio';

    const randomSuffix = Math.random().toString(36).substring(2, 7);
    const slug = `${baseSlug}-${randomSuffix}`;

    const newPortfolio = await prisma.portfolio.create({
      data: {
        slug,
        name: fullName,
        title: headline,
        theme,
        content: JSON.stringify(validatedData),
        isPublic: true,
      },
    });

    return NextResponse.json({
      success: true,
      portfolio: {
        id: newPortfolio.id,
        slug: newPortfolio.slug,
        theme: newPortfolio.theme,
        url: `/p/${newPortfolio.slug}`,
      },
    });
  } catch (error: any) {
    console.error('Error saving portfolio:', error);
    return NextResponse.json(
      { success: false, error: error?.message || 'Failed to save portfolio to database.' },
      { status: 500 }
    );
  }
}

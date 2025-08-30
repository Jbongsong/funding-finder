import { NextRequest, NextResponse } from 'next/server';
import { matchPrograms } from '@/lib/match';
import { SearchCriteria } from '@/lib/types';
import programsData from '@/data/programs.json';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { industry, stage, fundingNeed }: SearchCriteria = body;

    // Validate input
    if (!industry || !stage || !fundingNeed || fundingNeed <= 0) {
      return NextResponse.json(
        { error: 'Invalid input. Please provide industry, stage, and a positive funding need.' },
        { status: 400 }
      );
    }

    // Call matching function
    const results = matchPrograms(programsData, { industry, stage, fundingNeed });

    return NextResponse.json({ results });
  } catch (error) {
    console.error('Error in match API:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

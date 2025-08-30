import { FundingProgram, MatchResult, SearchCriteria } from './types';

export function matchPrograms(programs: FundingProgram[], criteria: SearchCriteria): MatchResult[] {
  const results: MatchResult[] = [];

  for (const program of programs) {
    let score = 0;
    const reasons: string[] = [];

    // Industry matching
    if (program.industries.includes(criteria.industry)) {
      score += 3;
      reasons.push(`Exact industry match: ${criteria.industry}`);
    } else if (hasCloseIndustryMatch(program.industries, criteria.industry)) {
      score += 1;
      reasons.push(`Close industry match: ${criteria.industry} → ${program.industries.join(', ')}`);
    }

    // Stage matching
    if (program.stages.includes(criteria.stage)) {
      score += 3;
      reasons.push(`Exact stage match: ${criteria.stage}`);
    } else if (hasCloseStageMatch(program.stages, criteria.stage)) {
      score += 1;
      reasons.push(`Close stage match: ${criteria.stage} → ${program.stages.join(', ')}`);
    }

    // Funding amount matching
    const amountMatch = checkFundingAmountMatch(program, criteria.fundingNeed);
    if (amountMatch.matches) {
      score += 1;
      reasons.push(amountMatch.reason);
    }

    if (score > 0) {
      results.push({
        program,
        score,
        reasons
      });
    }
  }

  // Sort by score (highest first) and return top 3
  return results
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);
}

function hasCloseIndustryMatch(programIndustries: string[], searchIndustry: string): boolean {
  const industryMappings: Record<string, string[]> = {
    'Technology': ['Software', 'SaaS', 'AI', 'ML', 'Data Science'],
    'Software': ['Technology', 'SaaS', 'AI', 'ML'],
    'SaaS': ['Technology', 'Software', 'B2B'],
    'Healthcare': ['MedTech', 'Digital Health', 'Biotech'],
    'MedTech': ['Healthcare', 'Digital Health', 'Biotech'],
    'FinTech': ['Financial Services', 'Blockchain', 'Payments'],
    'Clean Energy': ['Sustainability', 'Renewable Energy', 'Green Tech'],
    'EdTech': ['Education', 'E-learning', 'Online Learning'],
    'Manufacturing': ['Industrial', 'Hardware', 'Supply Chain']
  };

  const relatedIndustries = industryMappings[searchIndustry] || [];
  return programIndustries.some(industry => relatedIndustries.includes(industry));
}

function hasCloseStageMatch(programStages: string[], searchStage: string): boolean {
  const stageHierarchy = ['Pre-seed', 'Seed', 'Series A', 'Series B', 'Series C'];
  const searchIndex = stageHierarchy.indexOf(searchStage);
  
  if (searchIndex === -1) return false;
  
  // Check if any program stage is within 1 level of the search stage
  return programStages.some(stage => {
    const stageIndex = stageHierarchy.indexOf(stage);
    return stageIndex !== -1 && Math.abs(stageIndex - searchIndex) <= 1;
  });
}

function checkFundingAmountMatch(program: FundingProgram, fundingNeed: number): { matches: boolean; reason: string } {
  const maxAmount = program.maxAmount;
  const minAmount = program.minAmount || 0;
  
  // Check if funding need is within ±25% of maxAmount
  const lowerBound = maxAmount * 0.75;
  const upperBound = maxAmount * 1.25;
  
  if (fundingNeed >= lowerBound && fundingNeed <= upperBound) {
    return {
      matches: true,
      reason: `Funding need ($${fundingNeed.toLocaleString()}) within range of max amount ($${maxAmount.toLocaleString()})`
    };
  }
  
  // Check if funding need is within the program's min/max range
  if (fundingNeed >= minAmount && fundingNeed <= maxAmount) {
    return {
      matches: true,
      reason: `Funding need ($${fundingNeed.toLocaleString()}) within program range ($${minAmount.toLocaleString()} - $${maxAmount.toLocaleString()})`
    };
  }
  
  return {
    matches: false,
    reason: ''
  };
}

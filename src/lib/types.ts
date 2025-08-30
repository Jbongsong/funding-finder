export interface FundingProgram {
  id: string;
  title: string;
  industries: string[];
  stages: string[];
  maxAmount: number;
  minAmount?: number;
  tags: string[];
  applyUrl: string;
  notes: string;
}

export interface MatchResult {
  program: FundingProgram;
  score: number;
  reasons: string[];
}

export interface SearchCriteria {
  industry: string;
  stage: string;
  fundingNeed: number;
}

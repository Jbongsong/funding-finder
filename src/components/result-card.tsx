'use client';

import { MatchResult } from '@/lib/types';

interface ResultCardProps {
  result: MatchResult;
  rank: number;
}

export default function ResultCard({ result, rank }: ResultCardProps) {
  const { program, score, reasons } = result;

  const getRankColor = (rank: number) => {
    switch (rank) {
      case 1:
        return 'bg-gradient-to-r from-yellow-400 to-yellow-500 text-yellow-900';
      case 2:
        return 'bg-gradient-to-r from-gray-300 to-gray-400 text-gray-700';
      case 3:
        return 'bg-gradient-to-r from-amber-600 to-amber-700 text-amber-100';
      default:
        return 'bg-gray-500 text-white';
    }
  };

  const formatAmount = (amount: number) => {
    if (amount >= 1000000) {
      return `$${(amount / 1000000).toFixed(1)}M`;
    } else if (amount >= 1000) {
      return `$${(amount / 1000).toFixed(0)}K`;
    }
    return `$${amount.toLocaleString()}`;
  };

  return (
    <div className="bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden hover:shadow-xl transition-shadow duration-300">
      {/* Header with rank and score */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200">
        <div className="flex items-center space-x-3">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${getRankColor(rank)}`}>
            {rank}
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">{program.title}</h3>
            <p className="text-sm text-gray-700">Match Score: {score}/7</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold text-green-600">
            {formatAmount(program.maxAmount)}
          </p>
          <p className="text-xs text-gray-500">Max Funding</p>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-4">
        {/* Tags */}
                 <div>
           <h4 className="text-sm font-medium text-gray-700 mb-2">Eligibility Tags</h4>
           <div className="flex flex-wrap gap-2">
             {program.tags.map((tag) => (
               <span
                 key={tag}
                 className="px-2 py-1 bg-blue-600 text-white text-xs font-bold rounded-full"
               >
                 {tag}
               </span>
             ))}
           </div>
         </div>

                 {/* Matching Reasons */}
         <div>
           <h4 className="text-sm font-medium text-gray-700 mb-2">Why This Matched</h4>
           <ul className="space-y-1">
             {reasons.map((reason, index) => (
               <li key={index} className="text-sm text-gray-700 flex items-start">
                 <span className="text-green-500 mr-2">✓</span>
                 {reason}
               </li>
             ))}
           </ul>
         </div>

                 {/* Program Notes */}
         {program.notes && (
           <div>
             <h4 className="text-sm font-medium text-gray-700 mb-2">Program Details</h4>
             <p className="text-sm text-gray-700">{program.notes}</p>
           </div>
         )}

                 {/* Funding Range */}
         <div className="bg-gray-50 rounded-md p-3">
           <h4 className="text-sm font-medium text-gray-700 mb-1">Funding Range</h4>
           <p className="text-sm text-gray-700">
             {program.minAmount ? `${formatAmount(program.minAmount)} - ${formatAmount(program.maxAmount)}` : `Up to ${formatAmount(program.maxAmount)}`}
           </p>
         </div>
      </div>

      {/* Footer with Apply Button */}
      <div className="px-4 py-3 bg-gray-50 border-t border-gray-200">
                 <a
           href={program.applyUrl}
           target="_blank"
           rel="noopener noreferrer"
           className="w-full bg-blue-600 font-semibold text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors text-center block"
         >
          Apply Now
        </a>
      </div>
    </div>
  );
}

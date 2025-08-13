
import React from 'react';

interface ResultCardProps {
  title: string;
  content: string;
  description?: string;
}

const ResultCard: React.FC<ResultCardProps> = ({ title, content, description }) => {
  return (
    <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700">
      <h3 className="text-sm font-semibold text-fuchsia-400 mb-1 tracking-wider uppercase">{title}</h3>
      <p className="text-lg font-bold text-gray-100">{content}</p>
      {description && <p className="text-sm text-gray-400 mt-1">{description}</p>}
    </div>
  );
};

export default ResultCard;

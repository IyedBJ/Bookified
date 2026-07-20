import React from 'react';

interface UsageBadgeProps {
  used: number;
  total: number;
}

const UsageBadge: React.FC<UsageBadgeProps> = ({ used, total }) => {
  return (
    <div className="mb-8 text-sm font-medium text-gray-600">
      {used} of {total} books used <span className="text-blue-600">(Upgrade)</span>
    </div>
  );
};

export default UsageBadge;

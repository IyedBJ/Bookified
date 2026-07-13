import React from 'react';

interface SubmitButtonProps {
  isLoading: boolean;
}

const SubmitButton: React.FC<SubmitButtonProps> = ({ isLoading }) => {
  return (
    <button
      type="submit"
      disabled={isLoading}
      className="w-full py-3 bg-amber-900 hover:bg-amber-950 disabled:bg-amber-900 disabled:opacity-70 text-white font-semibold rounded-lg transition"
    >
      {isLoading ? 'Processing...' : 'Begin Synthesis'}
    </button>
  );
};

export default SubmitButton;

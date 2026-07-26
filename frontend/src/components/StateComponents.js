import React from 'react';
import { Loader } from 'lucide-react';

const LoadingSpinner = ({ message = 'Loading...' }) => {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <div className="relative w-16 h-16 mb-4">
        <div className="absolute inset-0 border-4 border-gray-200 rounded-full"></div>
        <div className="absolute inset-0 border-4 border-secondary border-t-primary rounded-full animate-spin"></div>
      </div>
      <p className="text-gray-600 font-semibold">{message}</p>
    </div>
  );
};

const ErrorMessage = ({ message, onRetry }) => {
  return (
    <div className="bg-red-50 border border-red-200 rounded-lg p-4 my-4">
      <div className="flex items-center gap-3">
        <div className="text-red-600 font-bold text-lg">⚠️</div>
        <div className="flex-1">
          <p className="text-red-800 font-semibold">Error</p>
          <p className="text-red-700 text-sm">{message}</p>
        </div>
        {onRetry && (
          <button
            onClick={onRetry}
            className="btn-primary py-2 px-4 text-sm whitespace-nowrap"
          >
            Retry
          </button>
        )}
      </div>
    </div>
  );
};

const SuccessMessage = ({ message }) => {
  return (
    <div className="bg-green-50 border border-green-200 rounded-lg p-4 my-4">
      <div className="flex items-center gap-3">
        <div className="text-green-600 font-bold text-lg">✓</div>
        <p className="text-green-800">{message}</p>
      </div>
    </div>
  );
};

const EmptyState = ({ message, icon = '📭' }) => {
  return (
    <div className="flex flex-col items-center justify-center py-12 bg-gray-50 rounded-lg">
      <div className="text-6xl mb-4">{icon}</div>
      <p className="text-gray-600 font-semibold text-center">{message}</p>
    </div>
  );
};

export { LoadingSpinner, ErrorMessage, SuccessMessage, EmptyState };

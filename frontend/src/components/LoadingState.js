import React from 'react';

const LoadingState = () => {
  return (
    <div className="max-w-md mx-auto py-16 text-center">

      <div className="p-8 rounded-xl shadow-lg bg-white dark:bg-gray-800">

        {/* Loader */}
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 border-4 border-blue-500 border-dashed rounded-full animate-spin"></div>
        </div>

        <h3 className="text-xl font-semibold mb-2 text-gray-800 dark:text-white">
          Analyzing Your Policy
        </h3>

        <p className="text-gray-500 mb-6">
          AI is reading your document...
        </p>

        {/* Steps */}
        <div className="space-y-3 text-left">

          <div className="flex items-center gap-3">
            <span className="text-green-500">✔</span>
            <span>Document Uploaded</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-green-500">✔</span>
            <span>Text Extracted</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="animate-pulse text-blue-500">●</span>
            <span>AI Analyzing Clauses</span>
          </div>

          <div className="flex items-center gap-3 text-gray-400">
            <span>○</span>
            <span>Generating Smart Report</span>
          </div>

        </div>

      </div>

    </div>
  );
};

export default LoadingState;
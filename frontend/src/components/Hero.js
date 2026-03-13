import React from 'react';

const Hero = () => {
  return (
    <div className="relative py-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-4xl mx-auto text-center">

        {/* Logo */}
        <div className="mb-6 flex justify-center">
          <div className="p-4 rounded-2xl shadow-xl bg-blue-600">
            <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
        </div>

        {/* Title */}
        <h1 className="text-5xl font-bold mb-4 text-gray-800 dark:text-white">
          InsureScan
        </h1>

        {/* Tagline */}
        <p className="text-xl text-gray-600 dark:text-gray-300 mb-6">
          Decode, Compare & Understand Insurance in Seconds
        </p>

        {/* Description */}
        <p className="max-w-2xl mx-auto text-gray-500 dark:text-gray-400 mb-10 leading-relaxed">
          Upload your insurance policy and our AI will identify hidden risks, 
          coverage gaps and explain everything in simple language.
        </p>

        {/* Feature badges */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          <span className="px-4 py-2 rounded-full text-sm font-medium bg-blue-100 text-blue-600">🔍 Smart OCR + AI</span>
          <span className="px-4 py-2 rounded-full text-sm font-medium bg-red-100 text-red-600">⚠️ Risk Detection</span>
          <span className="px-4 py-2 rounded-full text-sm font-medium bg-green-100 text-green-600">📄 PDF & Image</span>
          <span className="px-4 py-2 rounded-full text-sm font-medium bg-yellow-100 text-yellow-700">🇮🇳 Hindi Support</span>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">

          <div className="p-6 rounded-xl shadow-md bg-white dark:bg-gray-800">
            <div className="text-3xl mb-3">📤</div>
            <h4 className="font-semibold text-lg">Upload</h4>
            <p className="text-sm text-gray-500">Upload your policy PDF or photo</p>
          </div>

          <div className="p-6 rounded-xl shadow-md bg-white dark:bg-gray-800">
            <div className="text-3xl mb-3">🤖</div>
            <h4 className="font-semibold text-lg">AI Scan</h4>
            <p className="text-sm text-gray-500">Our AI analyzes every clause</p>
          </div>

          <div className="p-6 rounded-xl shadow-md bg-white dark:bg-gray-800">
            <div className="text-3xl mb-3">📊</div>
            <h4 className="font-semibold text-lg">Report</h4>
            <p className="text-sm text-gray-500">Get risk insights instantly</p>
          </div>

        </div>

      </div>
    </div>
  );
};

export default Hero;
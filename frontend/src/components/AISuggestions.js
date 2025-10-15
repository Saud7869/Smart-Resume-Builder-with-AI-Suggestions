import React from 'react';
import { Lightbulb, RefreshCw, CheckCircle, AlertCircle, Info } from 'lucide-react';

const AISuggestions = ({ suggestions, isLoading, onGetSuggestions }) => {
  const getSuggestionIcon = (type) => {
    switch (type) {
      case 'improvement':
        return <AlertCircle className="w-5 h-5 text-orange-500" />;
      case 'tip':
        return <Info className="w-5 h-5 text-blue-500" />;
      case 'error':
        return <AlertCircle className="w-5 h-5 text-red-500" />;
      default:
        return <Lightbulb className="w-5 h-5 text-yellow-500" />;
    }
  };

  const getSuggestionColor = (type) => {
    switch (type) {
      case 'improvement':
        return 'border-orange-200 bg-orange-50';
      case 'tip':
        return 'border-blue-200 bg-blue-50';
      case 'error':
        return 'border-red-200 bg-red-50';
      default:
        return 'border-yellow-200 bg-yellow-50';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-lg">
      <div className="flex justify-between items-center p-4 border-b border-gray-200">
        <div className="flex items-center space-x-2">
          <Lightbulb className="w-5 h-5 text-green-600" />
          <h2 className="text-lg font-semibold text-gray-900">AI Suggestions</h2>
        </div>
        <button
          onClick={onGetSuggestions}
          disabled={isLoading}
          className="flex items-center space-x-2 px-3 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors disabled:opacity-50"
        >
          {isLoading ? (
            <RefreshCw className="w-4 h-4 animate-spin" />
          ) : (
            <RefreshCw className="w-4 h-4" />
          )}
          <span>{isLoading ? 'Analyzing...' : 'Refresh'}</span>
        </button>
      </div>

      <div className="p-6">
        {isLoading ? (
          <div className="text-center py-8">
            <div className="inline-flex items-center space-x-2 text-green-600">
              <RefreshCw className="w-6 h-6 animate-spin" />
              <span>AI is analyzing your resume...</span>
            </div>
            <p className="text-sm text-gray-500 mt-2">
              This may take a few moments
            </p>
          </div>
        ) : suggestions.length === 0 ? (
          <div className="text-center py-8">
            <Lightbulb className="w-12 h-12 mx-auto mb-4 text-gray-300" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No suggestions yet</h3>
            <p className="text-gray-500 mb-4">
              Click "AI Suggestions" to get personalized recommendations for improving your resume.
            </p>
            <button
              onClick={onGetSuggestions}
              className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
            >
              Get AI Suggestions
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="mb-4">
              <p className="text-sm text-gray-600">
                Based on your resume content, here are some suggestions to help you stand out:
              </p>
            </div>
            
            {suggestions.map((suggestion, index) => (
              <div
                key={index}
                className={`border rounded-lg p-4 ${getSuggestionColor(suggestion.type)}`}
              >
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0 mt-0.5">
                    {getSuggestionIcon(suggestion.type)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <h3 className="text-sm font-semibold text-gray-900">
                        {suggestion.section}
                      </h3>
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        suggestion.type === 'improvement' 
                          ? 'bg-orange-100 text-orange-800' 
                          : 'bg-blue-100 text-blue-800'
                      }`}>
                        {suggestion.type}
                      </span>
                    </div>
                    
                    {suggestion.current && (
                      <div className="mb-3">
                        <p className="text-xs font-medium text-gray-600 mb-1">Current:</p>
                        <p className="text-sm text-gray-700 bg-gray-100 p-2 rounded italic">
                          "{suggestion.current}"
                        </p>
                      </div>
                    )}
                    
                    <div>
                      <p className="text-xs font-medium text-gray-600 mb-1">Suggestion:</p>
                      <p className="text-sm text-gray-800 leading-relaxed">
                        {suggestion.suggestion}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            <div className="mt-6 p-4 bg-gray-50 rounded-lg">
              <div className="flex items-start space-x-2">
                <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
                <div>
                  <h4 className="text-sm font-semibold text-gray-900 mb-1">
                    Pro Tips
                  </h4>
                  <ul className="text-sm text-gray-700 space-y-1">
                    <li>• Use action verbs to start bullet points (Led, Developed, Implemented)</li>
                    <li>• Quantify achievements with numbers and percentages when possible</li>
                    <li>• Tailor your resume to each job application</li>
                    <li>• Keep your resume to 1-2 pages maximum</li>
                    <li>• Use consistent formatting and professional fonts</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AISuggestions;

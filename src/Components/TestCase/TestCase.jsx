import { useCodeStore } from '@/store/useCodeStore';

const TestCasePane = () => {
  const { testCases, activeTestCaseId, setActiveTestCase, results, isRunning } = useCodeStore();

  const activeCase = testCases.find(c => c.id === activeTestCaseId) || testCases[0];

  return (
    <div className="flex flex-col h-full bg-[#1e1e1e] p-4 text-white">
      {/* Tab Header */}
      <div className="flex space-x-2 border-b border-gray-700 mb-4">
        {testCases.map((tc) => (
          <button
            key={tc.id}
            onClick={() => setActiveTestCase(tc.id)}
            className={`px-4 py-2 text-sm transition-colors ${
              activeTestCaseId === tc.id 
                ? 'bg-[#333] text-green-500 border-b-2 border-green-500' 
                : 'text-gray-400 hover:text-gray-200'
            }`}
          >
            Case {tc.id + 1}
          </button>
        ))}
      </div>

      {/* Case Details */}
      <div className="space-y-4">
        <div>
          <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Input:</h4>
          <div className="bg-[#2a2a2a] p-3 rounded-md font-mono text-sm">
            {activeCase.input}
          </div>
        </div>

        <div>
          <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Expected:</h4>
          <div className="bg-[#2a2a2a] p-3 rounded-md font-mono text-sm text-green-400">
            {activeCase.expected}
          </div>
        </div>

        {/* Status Indicator */}
        {isRunning && <div className="text-blue-400 animate-pulse">Running code...</div>}
        
        {results && !isRunning && (
          <div className="mt-4 p-3 bg-green-900/20 border border-green-700 rounded-md">
            <span className="text-green-500 font-bold">{results.status}</span>
            <span className="text-gray-400 text-xs ml-4">Runtime: {results.runtime}</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default TestCasePane
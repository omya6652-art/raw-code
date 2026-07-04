import React, { useState } from 'react';
import { AlertTriangle, Check, X, Image as ImageIcon, ChevronDown } from 'lucide-react';

const MOCK_ERRORS = [
  {
    id: 'ERR-9021',
    q_id: 'Q-PHY-402',
    chapter: 'Physics / Rotational Dynamics',
    description: 'The moment of inertia formula in the solution seems to be missing the 1/2 factor for a solid cylinder.',
    status: 'pending',
    date: '2 hours ago',
    reportedBy: 'rahul.s@example.com'
  },
  {
    id: 'ERR-9022',
    q_id: 'Q-CHE-115',
    chapter: 'Chemistry / Organic Rxns',
    description: 'The image for the reactant is cut off on the left side, making it hard to identify the leaving group.',
    status: 'pending',
    date: '5 hours ago',
    reportedBy: 'amit.k@example.com'
  }
];

export function ErrorDispatchModule() {
  const [errors, setErrors] = useState(MOCK_ERRORS);
  const [openUpdateId, setOpenUpdateId] = useState<string | null>(null);

  const dismissError = (id: string) => {
    setErrors(errors.filter(e => e.id !== id));
    if (openUpdateId === id) setOpenUpdateId(null);
  };

  const toggleUpdateMenu = (id: string) => {
    setOpenUpdateId(openUpdateId === id ? null : id);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-slate-800">Error Dispatch Center</h2>
          <p className="text-slate-500 text-sm mt-1">Review user-reported issues and correct answer keys.</p>
        </div>
        <div className="bg-rose-50 text-rose-600 px-3 py-1.5 rounded-full text-sm font-medium flex items-center">
          <AlertTriangle className="w-4 h-4 mr-2" />
          {errors.length} Pending Reports
        </div>
      </div>

      <div className="space-y-4">
        {errors.map((error) => (
          <div key={error.id} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-6">
            {/* Split Canvas Thumbnails */}
            <div className="flex flex-col space-y-2 w-full md:w-48 shrink-0">
              <div className="aspect-video bg-slate-100 rounded-lg flex items-center justify-center text-slate-400 border border-slate-200 relative overflow-hidden group">
                <ImageIcon className="w-6 h-6" />
                <span className="absolute bottom-1 left-2 text-[10px] font-semibold bg-white/80 px-1.5 py-0.5 rounded shadow-sm">Q-Thumb</span>
              </div>
              <div className="aspect-video bg-slate-100 rounded-lg flex items-center justify-center text-slate-400 border border-slate-200 relative overflow-hidden">
                <ImageIcon className="w-6 h-6" />
                <span className="absolute bottom-1 left-2 text-[10px] font-semibold bg-white/80 px-1.5 py-0.5 rounded shadow-sm">Sol-Thumb</span>
              </div>
            </div>

            {/* Error Details */}
            <div className="flex-1 flex flex-col">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="text-xs font-mono bg-slate-100 text-slate-600 px-2 py-0.5 rounded">{error.q_id}</span>
                    <span className="text-xs text-slate-400">&bull;</span>
                    <span className="text-xs text-slate-500">{error.chapter}</span>
                  </div>
                  <h4 className="text-sm font-medium text-slate-800">Student Report ({error.reportedBy})</h4>
                </div>
                <span className="text-xs text-slate-400 whitespace-nowrap">{error.date}</span>
              </div>
              
              <div className="bg-amber-50/50 border border-amber-100 p-3 rounded-lg text-sm text-slate-700 mb-4 flex-1">
                "{error.description}"
              </div>

              {/* Action Buttons */}
              <div className="flex items-center space-x-3 mt-auto">
                <button 
                  onClick={() => dismissError(error.id)}
                  className="flex items-center space-x-1.5 px-3 py-1.5 text-sm font-medium text-slate-600 hover:text-slate-800 hover:bg-slate-100 rounded transition-colors"
                >
                  <X className="w-4 h-4" />
                  <span>Dismiss Report</span>
                </button>
                
                <div className="relative">
                  <button 
                    onClick={() => toggleUpdateMenu(error.id)}
                    className="flex items-center space-x-1.5 px-3 py-1.5 text-sm font-medium text-indigo-600 bg-indigo-50 hover:bg-indigo-100 rounded transition-colors"
                  >
                    <Check className="w-4 h-4" />
                    <span>Update Answer Key</span>
                    <ChevronDown className="w-4 h-4 ml-1" />
                  </button>

                  {openUpdateId === error.id && (
                    <div className="absolute top-full left-0 mt-2 w-48 bg-white border border-slate-200 shadow-lg rounded-lg py-1 z-10 animate-in fade-in slide-in-from-top-2">
                      <div className="px-3 py-2 text-xs font-semibold text-slate-500 border-b border-slate-100 uppercase tracking-wide">
                        Change Correct Option
                      </div>
                      {['A', 'B', 'C', 'D'].map(opt => (
                        <button 
                          key={opt}
                          onClick={() => {
                            alert(`Answer key for ${error.q_id} updated to ${opt}`);
                            dismissError(error.id);
                          }}
                          className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-indigo-600 transition-colors"
                        >
                          Option {opt}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
        {errors.length === 0 && (
          <div className="text-center py-16 bg-slate-50 rounded-xl border border-dashed border-slate-200">
            <Check className="w-8 h-8 text-emerald-400 mx-auto mb-3" />
            <h3 className="text-lg font-medium text-slate-800">All caught up!</h3>
            <p className="text-slate-500 text-sm mt-1">No pending error reports in the queue.</p>
          </div>
        )}
      </div>
    </div>
  );
}

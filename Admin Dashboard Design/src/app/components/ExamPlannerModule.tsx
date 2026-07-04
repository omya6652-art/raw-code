import React, { useState } from 'react';
import { Plus, Trash2, Save, Image as ImageIcon, Settings2 } from 'lucide-react';

interface SectionConfig {
  id: string;
  name: string;
  questions: number;
  markCorrect: number;
  markWrong: number;
}

export function ExamPlannerModule() {
  const [sections, setSections] = useState<SectionConfig[]>([
    { id: '1', name: 'Physics', questions: 50, markCorrect: 1.0, markWrong: 0.0 }
  ]);

  const addSection = () => {
    setSections([...sections, { id: Date.now().toString(), name: '', questions: 0, markCorrect: 1.0, markWrong: 0.0 }]);
  };

  const removeSection = (id: string) => {
    setSections(sections.filter(s => s.id !== id));
  };

  const updateSection = (id: string, field: keyof SectionConfig, value: string | number) => {
    setSections(sections.map(s => s.id === id ? { ...s, [field]: value } : s));
  };

  const handleSave = () => {
    const config = JSON.stringify(sections, null, 2);
    alert(`Saved configuration:\n${config}`);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h2 className="text-2xl font-semibold text-slate-800">Exam Planner & Gateways</h2>
        <p className="text-slate-500 text-sm mt-1">Configure tests, set durations, and build section matrices.</p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Live Test Creator */}
        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm xl:col-span-1 h-fit">
          <div className="flex items-center space-x-2 mb-6">
            <Settings2 className="w-5 h-5 text-indigo-500" />
            <h3 className="text-lg font-medium text-slate-800">Live Test Creator</h3>
          </div>
          
          <form className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Test Title</label>
              <input type="text" placeholder="e.g. Grand Mock MHT-CET 2026" className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-sm" />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Time Limit (mins)</label>
                <input type="number" defaultValue={180} className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-sm" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Target Track</label>
                <select className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-sm bg-white">
                  <option>MHT-CET</option>
                  <option>JEE Mains</option>
                  <option>NEET</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Cover Image Path</label>
              <div className="flex">
                <span className="inline-flex items-center px-3 rounded-l-lg border border-r-0 border-slate-200 bg-slate-50 text-slate-500">
                  <ImageIcon className="w-4 h-4" />
                </span>
                <input type="text" placeholder="/assets/covers/mock1.png" className="flex-1 px-3 py-2 border border-slate-200 rounded-r-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-sm" />
              </div>
            </div>
          </form>
        </div>

        {/* Dynamic Section Matrix Builder */}
        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm xl:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-medium text-slate-800">Dynamic Section Matrix Builder</h3>
              <p className="text-sm text-slate-500">Define sections and marking schemes.</p>
            </div>
            <button 
              onClick={handleSave}
              className="flex items-center space-x-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
            >
              <Save className="w-4 h-4" />
              <span>Save Configuration</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm whitespace-nowrap">
              <thead className="bg-slate-50 border-y border-slate-200 text-slate-600 font-medium">
                <tr>
                  <th className="px-4 py-3">Section Name</th>
                  <th className="px-4 py-3 w-32">Questions</th>
                  <th className="px-4 py-3 w-32">+ Correct</th>
                  <th className="px-4 py-3 w-32">- Wrong</th>
                  <th className="px-4 py-3 w-16"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {sections.map((section) => (
                  <tr key={section.id} className="hover:bg-slate-50/50">
                    <td className="px-4 py-3">
                      <input 
                        type="text" 
                        value={section.name}
                        onChange={(e) => updateSection(section.id, 'name', e.target.value)}
                        placeholder="e.g. Physics" 
                        className="w-full px-2 py-1.5 border border-slate-200 rounded focus:outline-none focus:border-indigo-400 focus:ring-1 focus:ring-indigo-400"
                      />
                    </td>
                    <td className="px-4 py-3">
                      <input 
                        type="number" 
                        value={section.questions}
                        onChange={(e) => updateSection(section.id, 'questions', parseInt(e.target.value) || 0)}
                        className="w-full px-2 py-1.5 border border-slate-200 rounded focus:outline-none focus:border-indigo-400 focus:ring-1 focus:ring-indigo-400"
                      />
                    </td>
                    <td className="px-4 py-3">
                      <input 
                        type="number" 
                        step="0.25"
                        value={section.markCorrect}
                        onChange={(e) => updateSection(section.id, 'markCorrect', parseFloat(e.target.value) || 0)}
                        className="w-full px-2 py-1.5 border border-slate-200 rounded focus:outline-none focus:border-indigo-400 focus:ring-1 focus:ring-indigo-400 text-emerald-600 font-medium"
                      />
                    </td>
                    <td className="px-4 py-3">
                      <input 
                        type="number" 
                        step="0.25"
                        value={section.markWrong}
                        onChange={(e) => updateSection(section.id, 'markWrong', parseFloat(e.target.value) || 0)}
                        className="w-full px-2 py-1.5 border border-slate-200 rounded focus:outline-none focus:border-indigo-400 focus:ring-1 focus:ring-indigo-400 text-rose-600 font-medium"
                      />
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button 
                        onClick={() => removeSection(section.id)}
                        className="text-slate-400 hover:text-rose-500 transition-colors p-1.5 rounded hover:bg-rose-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          <div className="mt-4">
            <button 
              onClick={addSection}
              className="flex items-center space-x-1 text-sm text-indigo-600 font-medium hover:text-indigo-700 px-2 py-1.5 rounded hover:bg-indigo-50 transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Add Section Row</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

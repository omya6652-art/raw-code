import React, { useState } from 'react';
import { Layers, Plus, ChevronRight, ChevronDown, BookOpen, Folder, FileText, Trash2, Edit2 } from 'lucide-react';

interface SyllabusNode {
  id: string;
  title: string;
  type: 'track' | 'subject' | 'chapter';
  children?: SyllabusNode[];
}

const INITIAL_DATA: SyllabusNode[] = [
  {
    id: 't1',
    title: 'MHT-CET 2026',
    type: 'track',
    children: [
      {
        id: 's1',
        title: 'Physics',
        type: 'subject',
        children: [
          { id: 'c1', title: 'Rotational Dynamics', type: 'chapter' },
          { id: 'c2', title: 'Mechanical Properties of Fluids', type: 'chapter' },
          { id: 'c3', title: 'Kinetic Theory of Gases', type: 'chapter' }
        ]
      },
      {
        id: 's2',
        title: 'Chemistry',
        type: 'subject',
        children: [
          { id: 'c4', title: 'Solid State', type: 'chapter' },
          { id: 'c5', title: 'Solutions', type: 'chapter' }
        ]
      }
    ]
  },
  {
    id: 't2',
    title: 'JEE Mains',
    type: 'track',
    children: []
  }
];

export function GlobalSyllabusModule() {
  const [data, setData] = useState<SyllabusNode[]>(INITIAL_DATA);
  const [expanded, setExpanded] = useState<Set<string>>(new Set(['t1', 's1']));

  const toggleExpand = (id: string) => {
    const next = new Set(expanded);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setExpanded(next);
  };

  const renderNode = (node: SyllabusNode, level: number = 0) => {
    const isExpanded = expanded.has(node.id);
    const hasChildren = node.children && node.children.length > 0;
    
    let Icon = BookOpen;
    if (node.type === 'track') Icon = Layers;
    if (node.type === 'subject') Icon = Folder;
    if (node.type === 'chapter') Icon = FileText;

    return (
      <div key={node.id} className="w-full">
        <div 
          className={`flex items-center group py-2 px-3 hover:bg-slate-50 rounded-lg border border-transparent hover:border-slate-100 transition-colors ${level === 0 ? 'mt-2' : ''}`}
          style={{ paddingLeft: `${level * 1.5 + 0.75}rem` }}
        >
          <button 
            onClick={() => hasChildren ? toggleExpand(node.id) : undefined}
            className={`w-5 h-5 flex items-center justify-center mr-2 rounded hover:bg-slate-200 transition-colors ${!hasChildren && node.type !== 'chapter' ? 'opacity-50' : ''} ${node.type === 'chapter' ? 'invisible' : ''}`}
          >
            {isExpanded ? <ChevronDown className="w-4 h-4 text-slate-500" /> : <ChevronRight className="w-4 h-4 text-slate-500" />}
          </button>
          
          <Icon className={`w-4 h-4 mr-3 ${node.type === 'track' ? 'text-indigo-500' : node.type === 'subject' ? 'text-amber-500' : 'text-slate-400'}`} />
          
          <span className={`flex-1 text-sm ${node.type === 'track' ? 'font-semibold text-slate-800' : node.type === 'subject' ? 'font-medium text-slate-700' : 'text-slate-600'}`}>
            {node.title}
          </span>

          <div className="opacity-0 group-hover:opacity-100 flex items-center space-x-1 transition-opacity">
            {node.type !== 'chapter' && (
              <button className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded" title={`Add ${node.type === 'track' ? 'Subject' : 'Chapter'}`}>
                <Plus className="w-4 h-4" />
              </button>
            )}
            <button className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded" title="Edit">
              <Edit2 className="w-4 h-4" />
            </button>
            <button className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded" title="Delete">
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
        
        {isExpanded && node.children && (
          <div className="w-full">
            {node.children.map(child => renderNode(child, level + 1))}
            {node.children.length === 0 && (
              <div 
                className="py-2 text-sm text-slate-400 italic"
                style={{ paddingLeft: `${(level + 1) * 1.5 + 2.5}rem` }}
              >
                No {node.type === 'track' ? 'subjects' : 'chapters'} added yet.
              </div>
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500 h-full flex flex-col">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-slate-800">Global Syllabus Architect</h2>
          <p className="text-slate-500 text-sm mt-1">Manage macro structure—exams, subjects, and chapters dynamically.</p>
        </div>
        <button className="flex items-center space-x-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm">
          <Plus className="w-4 h-4" />
          <span>Add New Track</span>
        </button>
      </div>

      <div className="flex-1 bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden flex flex-col">
        <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
          <h3 className="text-sm font-medium text-slate-700">Syllabus Tree</h3>
          <div className="text-xs text-slate-500">
            Click chevron to expand/collapse. Hover over rows to add or edit.
          </div>
        </div>
        <div className="flex-1 overflow-y-auto p-4">
          <div className="max-w-3xl">
            {data.map(node => renderNode(node))}
          </div>
        </div>
      </div>
    </div>
  );
}

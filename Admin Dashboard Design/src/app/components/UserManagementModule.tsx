import React, { useState } from 'react';
import { Search, Filter, ChevronRight, X, BookOpen, Target, Award } from 'lucide-react';

const MOCK_STUDENTS = [
  { id: '1', name: 'Rahul Sharma', email: 'rahul.s@example.com', track: 'MHT-CET', enrolled: '2025-01-12', progress: 68 },
  { id: '2', name: 'Priya Patel', email: 'priya.p@example.com', track: 'JEE Mains', enrolled: '2025-02-04', progress: 42 },
  { id: '3', name: 'Amit Kumar', email: 'amit.k@example.com', track: 'NEET', enrolled: '2025-02-15', progress: 89 },
  { id: '4', name: 'Sneha Desai', email: 'sneha.d@example.com', track: 'MHT-CET', enrolled: '2025-03-01', progress: 15 },
  { id: '5', name: 'Vikram Singh', email: 'vikram.s@example.com', track: 'JEE Mains', enrolled: '2025-03-10', progress: 55 },
];

export function UserManagementModule() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStudent, setSelectedStudent] = useState<typeof MOCK_STUDENTS[0] | null>(null);

  const filteredStudents = MOCK_STUDENTS.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-500 relative h-full flex flex-col">
      <div>
        <h2 className="text-2xl font-semibold text-slate-800">User Management (CRM)</h2>
        <p className="text-slate-500 text-sm mt-1">Track student progress, engagement, and account details.</p>
      </div>

      <div className="bg-white rounded-xl border border-slate-100 shadow-sm flex flex-col flex-1 overflow-hidden">
        {/* Toolbar */}
        <div className="p-4 border-b border-slate-100 flex flex-col sm:flex-row gap-4 justify-between">
          <div className="relative max-w-md w-full">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search by name or email..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-sm"
            />
          </div>
          <div className="flex items-center space-x-2">
            <button className="flex items-center space-x-2 px-4 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors">
              <Filter className="w-4 h-4" />
              <span>Filter Track</span>
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto flex-1">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-medium">
              <tr>
                <th className="px-6 py-4">Student</th>
                <th className="px-6 py-4">Track</th>
                <th className="px-6 py-4">Enrolled Date</th>
                <th className="px-6 py-4">Syllabus Progress</th>
                <th className="px-6 py-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredStudents.map((student) => (
                <tr 
                  key={student.id} 
                  className="hover:bg-slate-50/70 cursor-pointer transition-colors"
                  onClick={() => setSelectedStudent(student)}
                >
                  <td className="px-6 py-4">
                    <div className="font-medium text-slate-800">{student.name}</div>
                    <div className="text-slate-500 text-xs">{student.email}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex px-2 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-medium">
                      {student.track}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-600">{student.enrolled}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3 w-48">
                      <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-indigo-500 rounded-full" 
                          style={{ width: `${student.progress}%` }}
                        />
                      </div>
                      <span className="text-xs font-medium text-slate-600 w-8">{student.progress}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-slate-400 hover:text-indigo-600">
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredStudents.length === 0 && (
            <div className="text-center py-12 text-slate-500 text-sm">
              No students found matching your search.
            </div>
          )}
        </div>
      </div>

      {/* Progress Overlay / Slide-over */}
      {selectedStudent && (
        <div className="absolute inset-0 bg-white/80 backdrop-blur-sm z-10 flex justify-end animate-in fade-in duration-200">
          <div className="w-full max-w-md bg-white border-l border-slate-200 shadow-2xl h-full flex flex-col slide-in-from-right-full duration-300">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h3 className="text-xl font-semibold text-slate-800">{selectedStudent.name}</h3>
                <p className="text-sm text-slate-500">{selectedStudent.email}</p>
              </div>
              <button 
                onClick={() => setSelectedStudent(null)}
                className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-6 flex-1 overflow-y-auto space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 text-center">
                  <Target className="w-6 h-6 text-indigo-500 mx-auto mb-2" />
                  <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">Avg Score</p>
                  <p className="text-2xl font-bold text-slate-800 mt-1">74%</p>
                </div>
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 text-center">
                  <BookOpen className="w-6 h-6 text-amber-500 mx-auto mb-2" />
                  <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">Bookmarks</p>
                  <p className="text-2xl font-bold text-slate-800 mt-1">142</p>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-slate-800 mb-3 flex items-center">
                  <Award className="w-4 h-4 mr-2 text-slate-400" />
                  Completed Mocks
                </h4>
                <div className="space-y-3">
                  {[1, 2, 3].map((mock) => (
                    <div key={mock} className="p-3 border border-slate-200 rounded-lg flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-slate-800">Grand Mock {mock} - {selectedStudent.track}</p>
                        <p className="text-xs text-slate-500">Attempted 2 days ago</p>
                      </div>
                      <div className="text-right">
                        <span className="text-sm font-bold text-indigo-600">{120 + mock * 5}</span>
                        <span className="text-xs text-slate-400"> / 200</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { InsightsModule } from './components/InsightsModule';
import { UserManagementModule } from './components/UserManagementModule';
import { ExamPlannerModule } from './components/ExamPlannerModule';
import { GlobalSyllabusModule } from './components/GlobalSyllabusModule';
import { ErrorDispatchModule } from './components/ErrorDispatchModule';

type ModuleType = 'insights' | 'crm' | 'planner' | 'syllabus' | 'errors';

export default function App() {
  const [activeModule, setActiveModule] = useState<ModuleType>('insights');

  const renderModule = () => {
    switch (activeModule) {
      case 'insights':
        return <InsightsModule />;
      case 'crm':
        return <UserManagementModule />;
      case 'planner':
        return <ExamPlannerModule />;
      case 'syllabus':
        return <GlobalSyllabusModule />;
      case 'errors':
        return <ErrorDispatchModule />;
      default:
        return <InsightsModule />;
    }
  };

  return (
    <div className="flex h-screen w-full bg-slate-50 font-sans overflow-hidden">
      {/* Left Sidebar: The Command Modules */}
      <Sidebar activeModule={activeModule} setActiveModule={setActiveModule} />

      {/* Right Viewport: Feature Matrix Breakdowns */}
      <main className="flex-1 h-full overflow-y-auto p-8 relative">
        <div className="max-w-6xl mx-auto h-full">
          {renderModule()}
        </div>
      </main>
    </div>
  );
}

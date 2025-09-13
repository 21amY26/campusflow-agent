import { useState } from 'react';
import { Navigation } from './components/Navigation';
import { TemplatesGallery } from './components/TemplatesGallery';
import { RunActionForm } from './components/RunActionForm';
import { ExecutionLogViewer } from './components/ExecutionLogViewer';
import { ApprovalDashboard } from './components/ApprovalDashboard';

export default function App() {
  const [activeScreen, setActiveScreen] = useState('templates');
  const [selectedTemplate, setSelectedTemplate] = useState(null);

  const handleTemplateSelect = (template: any) => {
    setSelectedTemplate(template);
    setActiveScreen('run');
  };

  const renderActiveScreen = () => {
    switch (activeScreen) {
      case 'templates':
        return <TemplatesGallery onSelectTemplate={handleTemplateSelect} />;
      case 'run':
        return <RunActionForm selectedTemplate={selectedTemplate} />;
      case 'logs':
        return <ExecutionLogViewer />;
      case 'approvals':
        return <ApprovalDashboard />;
      default:
        return <TemplatesGallery onSelectTemplate={handleTemplateSelect} />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Navigation 
        activeScreen={activeScreen} 
        onScreenChange={setActiveScreen} 
      />
      {renderActiveScreen()}
    </div>
  );
}
import { 
  LayoutGrid, 
  Play, 
  FileText, 
  CheckSquare, 
  Users
} from 'lucide-react';

interface NavigationProps {
  activeScreen: string;
  onScreenChange: (screen: string) => void;
}

export function Navigation({ activeScreen, onScreenChange }: NavigationProps) {
  const navItems = [
    { id: 'templates', label: 'Dashboard', icon: LayoutGrid },
    { id: 'run', label: 'Run Action', icon: Play },
    { id: 'logs', label: 'Execution Logs', icon: FileText },
    { id: 'approvals', label: 'Approvals', icon: CheckSquare },
  ];

  return (
    <div className="w-64 bg-gradient-to-b from-blue-600 to-red-600 h-screen p-4">
      <div className="mb-8">
        <div className="flex items-center gap-2 text-white mb-2">
          <Users className="w-8 h-8" />
          <h1 className="text-xl font-semibold">CampusFlow Agent</h1>
        </div>
        <p className="text-blue-100 text-sm">Workflow Automation Platform</p>
      </div>
      
      <nav className="space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeScreen === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => onScreenChange(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                isActive
                  ? 'bg-white text-blue-600 shadow-lg'
                  : 'text-white hover:bg-white/10'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
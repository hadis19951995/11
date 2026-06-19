import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LayoutDashboard, 
  UserPlus, 
  Layers, 
  RefreshCw, 
  FileCode, 
  Terminal, 
  Minimize2, 
  Maximize2, 
  X, 
  Cpu, 
  ShieldCheck, 
  Settings, 
  Info,
  Calendar,
  Layers2,
  HardDrive
} from 'lucide-react';

import { Workspace } from './types';
import DashboardScreen from './components/DashboardScreen';
import WizardScreen from './components/WizardScreen';
import WorkspacesScreen from './components/WorkspacesScreen';
import UpdatesScreen from './components/UpdatesScreen';
import WpfSpecPanel from './components/WpfSpecPanel';

const INITIAL_WORKSPACES: Workspace[] = [
  {
    id: 'ws-python',
    name: 'Python Anaconda Sandbox',
    path: 'C:\\HadiWorkspaces\\python-ai-sandbox',
    status: 'Ready',
    version: '2.1.0-Stable',
    lastLaunched: '1 hour ago',
    components: ['Python', 'pipenv', 'Jupyter'],
    sizeGb: 2.1
  },
  {
    id: 'ws-react',
    name: 'React Fullstack Template',
    path: 'C:\\Users\\Developer\\Workspaces\\react-fullstack',
    status: 'Update Available',
    version: '0.9.8-Beta',
    lastLaunched: 'Yesterday',
    components: ['Node.js', 'npm', 'Vite'],
    sizeGb: 1.5
  },
  {
    id: 'ws-rust',
    name: 'Rust Microservices Engine',
    path: 'D:\\SourceCode\\rust-native-api',
    status: 'Installed',
    version: '1.0.5-Release',
    lastLaunched: '3 days ago',
    components: ['Rust', 'cargo', 'tokio'],
    sizeGb: 3.4
  }
];

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<'dashboard' | 'wizard' | 'workspaces' | 'updates' | 'spec'>('dashboard');
  const [workspaces, setWorkspaces] = useState<Workspace[]>(INITIAL_WORKSPACES);
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(false);
  const [showWpfCompanionSplit, setShowWpfCompanionSplit] = useState<boolean>(false);

  // System time tracker
  const [currentTime, setCurrentTime] = useState<string>('07:50 AM');

  useEffect(() => {
    // Keep internal clocks matching the workspace sandbox state nicely
    const updateTime = () => {
      const now = new Date();
      let hours = now.getHours();
      const minutes = now.getMinutes().toString().padStart(2, '0');
      const ampm = hours >= 12 ? 'PM' : 'AM';
      hours = hours % 12;
      hours = hours ? hours : 12; // the hour '0' should be '12'
      setCurrentTime(`${hours}:${minutes} ${ampm}`);
    };
    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  // Workspace actions
  const handleAddWorkspace = (newWorkspace: Workspace) => {
    setWorkspaces(prev => [newWorkspace, ...prev]);
    setCurrentScreen('workspaces');
  };

  const handleRemoveWorkspace = (id: string) => {
    setWorkspaces(prev => prev.filter(ws => ws.id !== id));
  };

  const handleUpdateCompleted = () => {
    // Mark React Fullstack index as fully updated successfully
    setWorkspaces(prev => prev.map(ws => {
      if (ws.id === 'ws-react') {
        return {
          ...ws,
          status: 'Ready',
          version: '1.0.0-R1',
          sizeGb: 1.6
        };
      }
      return ws;
    }));
  };

  const pendingUpdatesCount = workspaces.filter(w => w.status === 'Update Available').length;

  return (
    <div className="min-h-screen bg-[#07080b] p-2 md:p-4 flex flex-col justify-start relative">
      
      {/* Decorative desktop gradients */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 w-[400px] h-[400px] bg-purple-600/5 rounded-full blur-3xl pointer-events-none"></div>

      {/* Main OS Window Wrapper */}
      <div className="w-full max-w-7xl mx-auto rounded-xl bg-window-bg border border-white/10 shadow-fluent flex flex-col overflow-hidden relative z-10 flex-1">
        
        {/* WINDOW TITLES CHROME (Title Bar) */}
        <div className="bg-[#121319] border-b border-panel-border px-4 py-3 flex items-center justify-between select-none shrink-0" id="windows-title-chrome">
          <div className="flex items-center gap-2.5">
            {/* Hadi Logo Node icon */}
            <div className="w-5 h-5 rounded bg-accent-primary flex items-center justify-center font-display font-bold text-white text-xs tracking-tight shadow-md select-none">
              H
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-semibold text-white">Hadi Desktop</span>
              <span className="bg-neutral-800 text-[10px] font-mono font-medium px-1.5 py-0.2 rounded text-neutral-400">Workspace Installer</span>
            </div>
          </div>

          {/* Quick search & System info bar */}
          <div className="hidden md:flex items-center gap-3">
            <span className="text-[10px] text-neutral-400 font-mono flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping"></span> Daemon Online
            </span>
            <div className="h-3 w-px bg-white/10" />
            <span className="text-[10px] text-neutral-400 font-mono flex items-center gap-1">
              <HardDrive className="w-3 h-3 text-neutral-500" /> CLI v2.4.0
            </span>
          </div>

          {/* Minimize/Maximize/Exit buttons layout */}
          <div className="flex items-center gap-2">
            
            {/* Code companion toggle */}
            <button 
              onClick={() => setShowWpfCompanionSplit(prev => !prev)}
              className={`hidden lg:flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-mono font-medium rounded-xl border transition-all cursor-pointer ${
                showWpfCompanionSplit 
                  ? 'bg-indigo-600/25 border-indigo-500/40 text-indigo-300' 
                  : 'bg-white/5 hover:bg-white/10 border-white/5 text-neutral-400 hover:text-white'
              }`}
              id="spec-split-toggle-btn"
            >
              <FileCode className="w-3.5 h-3.5" /> <span>WPF Companion Split {showWpfCompanionSplit ? 'ON' : 'OFF'}</span>
            </button>

            <div className="h-3.5 w-px bg-white/10 hidden lg:block" />

            <div className="flex items-center">
              <button className="p-1 hover:bg-white/5 rounded text-neutral-400 hover:text-white transition-colors cursor-pointer">
                <Minimize2 className="w-3.5 h-3.5" />
              </button>
              <button className="p-1 hover:bg-white/5 rounded text-neutral-400 hover:text-white transition-colors cursor-pointer">
                <Maximize2 className="w-3.5 h-3.5" />
              </button>
              <button className="p-1 hover:bg-red-650 rounded text-neutral-400 hover:text-white transition-colors cursor-pointer">
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* BODY CONTAINER BLOCK */}
        <div className="flex flex-1 flex-col lg:flex-row min-h-0">
          
          {/* SIDEBAR NAVIGATION */}
          <div className={`bg-neutral-950/25 backdrop-blur-md border-b lg:border-b-0 lg:border-r border-white/5 transition-all flex flex-row lg:flex-col justify-between shrink-0 select-none ${
            sidebarCollapsed ? 'lg:w-16' : 'lg:w-60'
          }`} id="fluent-navigation-sidebar">
            
            {/* Nav Menu Lists */}
            <div className="flex flex-row lg:flex-col lg:space-y-1.5 p-2 md:p-3 overflow-x-auto lg:overflow-visible flex-1 items-center lg:items-stretch gap-1 lg:gap-0">
              
              <button
                onClick={() => setCurrentScreen('dashboard')}
                className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all w-full leading-none cursor-pointer ${
                  currentScreen === 'dashboard' 
                    ? 'bg-blue-600/20 text-blue-300 border border-blue-500/25 shadow-sm' 
                    : 'text-neutral-400 hover:text-white hover:bg-white/5 border border-transparent'
                }`}
                id="sidebar-nav-dashboard"
              >
                <LayoutDashboard className="w-4 h-4 text-blue-400" />
                <span className={`transition-opacity ${sidebarCollapsed ? 'lg:hidden' : 'block'}`}>Cockpit Dashboard</span>
              </button>

              <button
                onClick={() => setCurrentScreen('wizard')}
                className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all w-full leading-none cursor-pointer ${
                  currentScreen === 'wizard' 
                    ? 'bg-blue-600/20 text-blue-300 border border-blue-500/25 shadow-sm' 
                    : 'text-neutral-400 hover:text-white hover:bg-white/5 border border-transparent'
                }`}
                id="sidebar-nav-wizard"
              >
                <UserPlus className="w-4 h-4 text-blue-400" />
                <span className={`transition-opacity ${sidebarCollapsed ? 'lg:hidden' : 'block'}`}>Install Workspace</span>
              </button>

              <button
                onClick={() => setCurrentScreen('workspaces')}
                className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all w-full leading-none cursor-pointer ${
                  currentScreen === 'workspaces' 
                    ? 'bg-blue-600/20 text-blue-300 border border-blue-500/25 shadow-sm' 
                    : 'text-neutral-400 hover:text-white hover:bg-white/5 border border-transparent'
                }`}
                id="sidebar-nav-workspaces"
              >
                <Layers className="w-4 h-4 text-blue-400" />
                <div className="flex-1 flex justify-between items-center min-w-0">
                  <span className={`transition-opacity truncate ${sidebarCollapsed ? 'lg:hidden' : 'block'}`}>Workspace Hub</span>
                  {!sidebarCollapsed && (
                    <span className="bg-white/10 text-[10px] text-neutral-300 border border-white/5 font-mono px-1.5 py-0.2 rounded font-bold ml-1.5 shrink-0">
                      {workspaces.length}
                    </span>
                  )}
                </div>
              </button>

              <button
                onClick={() => setCurrentScreen('updates')}
                className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all w-full leading-none cursor-pointer relative ${
                  currentScreen === 'updates' 
                    ? 'bg-blue-600/20 text-blue-300 border border-blue-500/25 shadow-sm' 
                    : 'text-neutral-400 hover:text-white hover:bg-white/5 border border-transparent'
                }`}
                id="sidebar-nav-updates"
              >
                <RefreshCw className={`w-4 h-4 text-blue-400 ${pendingUpdatesCount > 0 && currentScreen !== 'updates' ? 'animate-idle' : ''}`} />
                <div className="flex-1 flex justify-between items-center min-w-0">
                  <span className={`transition-opacity truncate ${sidebarCollapsed ? 'lg:hidden' : 'block'}`}>Software Updates</span>
                  {pendingUpdatesCount > 0 && !sidebarCollapsed && (
                    <span className="bg-amber-500/90 text-black text-[9px] font-bold px-1.5 py-0.2 rounded-full shrink-0 ml-1.5">
                      {pendingUpdatesCount} NEW
                    </span>
                  )}
                </div>
              </button>

              <button
                onClick={() => setCurrentScreen('spec')}
                className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all w-full leading-none cursor-pointer ${
                  currentScreen === 'spec' 
                    ? 'bg-blue-600/20 text-blue-300 border border-blue-500/25 shadow-sm' 
                    : 'text-neutral-400 hover:text-white hover:bg-white/5 border border-transparent'
                }`}
                id="sidebar-nav-spec"
              >
                <FileCode className="w-4 h-4 text-blue-400" />
                <span className={`transition-opacity ${sidebarCollapsed ? 'lg:hidden' : 'block'}`}>WPF Specification</span>
              </button>
            </div>

            {/* User Profile Card (On Larger desktop viewport only) */}
            {!sidebarCollapsed && (
              <div className="hidden lg:block p-4 border-t border-white/5 space-y-3 shrink-0">
                <div className="flex items-center gap-2 px-1">
                  <div className="w-7 h-7 rounded-full bg-blue-600 flex items-center justify-center font-bold text-white text-xs tracking-wide shadow-sm">
                    SD
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] font-bold text-white truncate leading-none">Senior Developer</div>
                    <div className="text-[9px] font-mono text-neutral-450 truncate mt-0.5">WPF Team Lead</div>
                  </div>
                </div>

                <div className="rounded-xl bg-white/5 p-2 px-2.5 border border-white/5 space-y-1">
                  <div className="flex justify-between items-center text-[9px] text-neutral-400 font-mono">
                    <span>Host CPU thread</span>
                    <span>3.6 GHz</span>
                  </div>
                  <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500 rounded-full" style={{ width: '42%' }}></div>
                  </div>
                </div>
              </div>
            )}
            
            {/* Collapse toggle selector on side */}
            <div className="hidden lg:block border-t border-white/5 p-2">
              <button 
                onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
                className="w-full py-2 rounded-lg hover:bg-white/5 text-[10px] font-mono tracking-wider text-neutral-500 hover:text-neutral-300 uppercase shrink-0 transition-all cursor-pointer select-none"
              >
                {sidebarCollapsed ? 'Expand ➜' : 'Collapse ⬅'}
              </button>
            </div>
            
          </div>

          {/* VIEWPORT AREA CONSOLE FRAME */}
          <div className="flex-1 flex flex-col md:flex-row min-h-0 overflow-y-auto lg:overflow-hidden divide-y md:divide-y-0 md:divide-x divide-white/5">
            
            {/* PRIMARY ACTIVE SCREEN */}
            <div className="flex-1 p-4 md:p-6 overflow-y-auto min-w-0 min-h-[400px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentScreen}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  transition={{ duration: 0.15 }}
                >
                  {currentScreen === 'dashboard' && (
                    <DashboardScreen 
                      onNavigate={setCurrentScreen} 
                      workspaces={workspaces} 
                    />
                  )}
                  {currentScreen === 'wizard' && (
                    <WizardScreen 
                      onCancel={() => setCurrentScreen('dashboard')}
                      onAddWorkspace={handleAddWorkspace}
                    />
                  )}
                  {currentScreen === 'workspaces' && (
                    <WorkspacesScreen 
                      workspaces={workspaces} 
                      onRemoveWorkspace={handleRemoveWorkspace}
                      onNavigate={setCurrentScreen}
                    />
                  )}
                  {currentScreen === 'updates' && (
                    <UpdatesScreen 
                      onUpdateCompleted={handleUpdateCompleted} 
                    />
                  )}
                  {currentScreen === 'spec' && (
                    <WpfSpecPanel />
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* SPLIT SCREEN LEVEL 2: WPF COMPANION SIDE-BY-SIDE ON REQUEST */}
            {showWpfCompanionSplit && (
              <div className="w-full md:w-[480px] shrink-0 bg-neutral-950/45 backdrop-blur-md p-4 md:p-6 overflow-y-auto h-[600px] lg:h-auto border-t md:border-t-0 md:border-l border-white/5 animate-fade-in-right">
                <div className="flex items-center justify-between pb-3 border-b border-white/5 mb-4">
                  <div className="flex items-center gap-2">
                    <FileCode className="text-blue-400 w-5 h-5" />
                    <span className="font-display font-medium text-white text-sm">WPF XAML Spec Editor</span>
                  </div>
                  <button 
                    onClick={() => setShowWpfCompanionSplit(false)}
                    className="p-1 hover:bg-white/5 rounded text-neutral-400 hover:text-white cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <WpfSpecPanel />
              </div>
            )}

          </div>

        </div>

        {/* WINDOWS STATUS FOOTER BAR */}
        <div className="bg-white/[0.01] backdrop-blur-sm border-t border-white/5 px-4 py-2.5 flex items-center justify-between select-none text-[10px] text-neutral-500 font-mono shrink-0" id="windows-footer-status">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span> Ready
            </span>
            <span className="hidden sm:inline">Active Thread Frame: UTC-7 / Standard Node</span>
            <span className="hidden md:inline text-neutral-450">Disk Compliance: {workspaces.reduce((acc, c) => acc + c.sizeGb, 0).toFixed(1)}GB mapped</span>
          </div>

          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5"><Calendar className="w-3 h-3 text-neutral-500" /> June 19, 2026</span>
            <span className="text-neutral-300 bg-white/5 px-2.5 py-0.5 rounded-lg border border-white/5">{currentTime}</span>
          </div>
        </div>

      </div>
    </div>
  );
}

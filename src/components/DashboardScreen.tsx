import { motion } from 'motion/react';
import { 
  FolderPlus, 
  RefreshCw, 
  Terminal, 
  Layers, 
  Cpu, 
  Database, 
  ShieldCheck, 
  Activity, 
  ArrowRight,
  Info
} from 'lucide-react';
import { Workspace } from '../types';

interface DashboardScreenProps {
  onNavigate: (screen: 'dashboard' | 'wizard' | 'workspaces' | 'updates') => void;
  workspaces: Workspace[];
}

export default function DashboardScreen({ onNavigate, workspaces }: DashboardScreenProps) {
  const pendingUpdatesCount = workspaces.filter(w => w.status === 'Update Available').length;
  const totalDiskGb = workspaces.reduce((acc, curr) => acc + curr.sizeGb, 0).toFixed(1);
  const totalWorkspaces = workspaces.length;

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="flex flex-col md:flex-row md:items-center md:shadow-fluent md:justify-between p-6 rounded-2xl glass-panel relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-8 left-1/4 w-96 h-96 bg-purple-600/5 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="space-y-2 relative z-10 max-w-xl">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/20">
            <span className="w-1.5 h-1.5 mr-1.5 bg-blue-400 rounded-full animate-pulse"></span>
            Version 2.4.0-Stable
          </span>
          <h1 className="text-3xl font-display font-bold tracking-tight text-white">
            Welcome to Hadi Desktop
          </h1>
          <p className="text-sm text-neutral-300 leading-relaxed">
            Your centralized control cockpit for orchestrating hermetic development environments, SDK pathings, and toolchain configurations.
          </p>
        </div>

        <div className="mt-4 md:mt-0 flex items-center gap-3 relative z-10">
          <div className="text-right hidden sm:block">
            <div className="text-xs text-neutral-405">Development Health</div>
            <div className="text-sm font-semibold text-emerald-400 flex items-center justify-end gap-1.5">
              <ShieldCheck className="w-4 h-4" /> Fully Compliant
            </div>
          </div>
          <div className="w-1.5 h-10 bg-white/10 rounded-full hidden sm:block"></div>
          <button 
            onClick={() => onNavigate('wizard')}
            className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 active:bg-blue-750 transition-all text-white font-semibold text-xs tracking-wider uppercase rounded-lg flex items-center gap-2 group cursor-pointer shadow-lg hover:shadow-blue-500/15"
            id="dashboard-quick-install-btn"
          >
            Quick Install <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>

      {/* Main Large Visual Grid Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Install Workspace */}
        <motion.div 
          onClick={() => onNavigate('wizard')}
          whileHover={{ y: -4, scale: 1.015 }}
          transition={{ duration: 0.15 }}
          className="group relative overflow-hidden p-6 rounded-2xl glass-panel-card shadow-card hover:bg-white/[0.05] hover:border-blue-500/40 transition-all cursor-pointer flex flex-col justify-between h-48"
          id="cmd-card-install"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-bl-full group-hover:bg-blue-500/20 transition-all duration-300"></div>
          
          <div className="flex items-center justify-between">
            <div className="p-3 rounded-xl bg-blue-500/10 text-blue-400 group-hover:bg-blue-500/25 group-hover:text-blue-300 transition-all">
              <FolderPlus className="w-6 h-6" />
            </div>
            <span className="text-[10px] font-mono tracking-wider text-neutral-550 uppercase group-hover:text-blue-400 transition-colors">Wiz.01</span>
          </div>

          <div className="space-y-1 z-10">
            <h3 className="text-lg font-bold text-white group-hover:text-blue-300 transition-colors flex items-center gap-1.5">
              Install Workspace <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
            </h3>
            <p className="text-xs text-neutral-300 leading-relaxed">
              Provision isolated toolchains, configure local folder templates and build dependencies dynamically.
            </p>
          </div>
        </motion.div>

        {/* Card 2: Update Existing */}
        <motion.div 
          onClick={() => onNavigate('updates')}
          whileHover={{ y: -4, scale: 1.015 }}
          transition={{ duration: 0.15 }}
          className="group relative overflow-hidden p-6 rounded-2xl glass-panel-card shadow-card hover:bg-white/[0.05] hover:border-amber-500/40 transition-all cursor-pointer flex flex-col justify-between h-48"
          id="cmd-card-update"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-bl-full group-hover:bg-amber-500/20 transition-all duration-300"></div>
          
          <div className="flex items-center justify-between">
            <div className="p-3 rounded-xl bg-amber-500/10 text-amber-500 group-hover:bg-amber-500/25 group-hover:text-amber-400 transition-all relative">
              <RefreshCw className="w-6 h-6 animate-idle group-hover:rotate-180 transition-transform duration-700" />
              {pendingUpdatesCount > 0 && (
                <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-amber-500 text-[9px] font-bold text-black border border-[#0d0e12] rounded-full flex items-center justify-center animate-bounce">
                  {pendingUpdatesCount}
                </span>
              )}
            </div>
            <span className="text-[10px] font-mono tracking-wider text-neutral-550 uppercase group-hover:text-amber-400 transition-colors">Upd.02</span>
          </div>

          <div className="space-y-1 z-10">
            <h3 className="text-lg font-bold text-white group-hover:text-amber-400 transition-colors flex items-center gap-1.5">
              Update Manager <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
            </h3>
            <p className="text-xs text-neutral-300 leading-relaxed">
              Verify compatibility, review official release notes, and install service pack updates instantly.
            </p>
          </div>
        </motion.div>

        {/* Card 3: Launch Workspace */}
        <motion.div 
          onClick={() => onNavigate('workspaces')}
          whileHover={{ y: -4, scale: 1.015 }}
          transition={{ duration: 0.15 }}
          className="group relative overflow-hidden p-6 rounded-2xl glass-panel-card shadow-card hover:bg-white/[0.05] hover:border-emerald-500/40 transition-all cursor-pointer flex flex-col justify-between h-48"
          id="cmd-card-launch"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-bl-full group-hover:bg-emerald-500/20 transition-all duration-300"></div>
          
          <div className="flex items-center justify-between">
            <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-400 group-hover:bg-emerald-500/25 group-hover:text-emerald-300 transition-colors">
              <Terminal className="w-6 h-6" />
            </div>
            <span className="text-[10px] font-mono tracking-wider text-neutral-550 uppercase group-hover:text-emerald-400 transition-colors">Launch.03</span>
          </div>

          <div className="space-y-1 z-10">
            <h3 className="text-lg font-bold text-white group-hover:text-emerald-300 transition-colors flex items-center gap-1.5">
              Launch Console <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
            </h3>
            <p className="text-xs text-neutral-300 leading-relaxed">
              Instantiate the sandboxed terminal shell, bind workspace environmental variables, and run projects offline.
            </p>
          </div>
        </motion.div>

        {/* Card 4: Show Installed Workspaces */}
        <motion.div 
          onClick={() => onNavigate('workspaces')}
          whileHover={{ y: -4, scale: 1.015 }}
          transition={{ duration: 0.15 }}
          className="group relative overflow-hidden p-6 rounded-2xl glass-panel-card shadow-card hover:bg-white/[0.05] hover:border-purple-500/40 transition-all cursor-pointer flex flex-col justify-between h-48"
          id="cmd-card-list"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-bl-full group-hover:bg-purple-500/20 transition-all duration-300"></div>
          
          <div className="flex items-center justify-between">
            <div className="p-3 rounded-xl bg-purple-500/10 text-purple-400 group-hover:bg-purple-500/25 group-hover:text-purple-300 transition-colors">
              <Layers className="w-6 h-6" />
            </div>
            <span className="text-[10px] font-mono tracking-wider text-neutral-550 uppercase group-hover:text-purple-400 transition-colors">List.04</span>
          </div>

          <div className="space-y-1 z-10">
            <h3 className="text-lg font-bold text-white group-hover:text-purple-300 transition-colors flex items-center gap-1.5">
              Show Workspaces <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
            </h3>
            <p className="text-xs text-neutral-300 leading-relaxed">
              Review and audit paths, status logs, total storage, and template details of active environments.
            </p>
          </div>
        </motion.div>
      </div>

      {/* Metrics & Dev Cockpit Widgets */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Core Metrics Summary */}
        <div className="p-5 rounded-2xl glass-panel-card shadow-card space-y-4">
          <h3 className="text-sm font-bold tracking-wider text-neutral-300 uppercase flex items-center gap-2">
            <Activity className="w-4 h-4 text-blue-500" /> Cockpit Metrics
          </h3>
          <div className="grid grid-cols-3 gap-2">
            <div className="p-3 rounded-xl bg-white/[0.04] border border-white/5 text-center">
              <div className="text-xl font-bold font-display text-white">{totalWorkspaces}</div>
              <div className="text-[9px] text-neutral-400 uppercase font-mono mt-1">Total Path</div>
            </div>
            <div className="p-3 rounded-xl bg-white/[0.04] border border-white/5 text-center">
              <div className="text-xl font-bold font-display text-amber-400">{pendingUpdatesCount}</div>
              <div className="text-[9px] text-neutral-400 uppercase font-mono mt-1">Updates</div>
            </div>
            <div className="p-3 rounded-xl bg-white/[0.04] border border-white/5 text-center">
              <div className="text-xl font-bold font-display text-blue-400">{totalDiskGb}G</div>
              <div className="text-[9px] text-neutral-400 uppercase font-mono mt-1">Disk Use</div>
            </div>
          </div>

          <div className="space-y-2 mt-4">
            <div className="flex justify-between items-center text-xs">
              <span className="text-neutral-400">Disk allocation threshold</span>
              <span className="text-neutral-300 font-mono">18.4GB / 100GB</span>
            </div>
            <div className="w-full h-1.5 bg-neutral-900 rounded-full overflow-hidden">
              <div className="h-full bg-blue-600 rounded-full" style={{ width: '18.4%' }}></div>
            </div>
          </div>
        </div>

        {/* System Node Resources Monitor */}
        <div className="p-5 rounded-2xl glass-panel-card shadow-card space-y-4">
          <h3 className="text-sm font-bold tracking-wider text-neutral-300 uppercase flex items-center gap-2">
            <Cpu className="w-4 h-4 text-pink-500" /> Host Machine Resources
          </h3>
          <div className="space-y-3">
            <div className="space-y-1">
              <div className="flex justify-between items-center text-xs">
                <span className="text-neutral-400 flex items-center gap-1.5">
                  <Database className="w-3.5 h-3.5 text-pink-400/80" /> Pagefile Thread Memory usage
                </span>
                <span className="text-neutral-300 font-mono">31%</span>
              </div>
              <div className="w-full h-1 bg-neutral-900 rounded-full overflow-hidden">
                <div className="h-full bg-pink-550 rounded-full" style={{ width: '31%' }}></div>
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between items-center text-xs">
                <span className="text-neutral-400 flex items-center gap-1.5">
                  <Cpu className="w-3.5 h-3.5 text-blue-400/80" /> Hadi CLI Core daemon (Thread ID #1410)
                </span>
                <span className="text-neutral-300 font-mono text-emerald-400">0.2% CPU</span>
              </div>
              <div className="w-full h-1 bg-neutral-900 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-400 rounded-full animate-pulse" style={{ width: '5%' }}></div>
              </div>
            </div>
          </div>
          <div className="pt-2 border-t border-white/5 flex items-center gap-1 text-[11px] text-neutral-400">
            <Info className="w-3 h-3 text-neutral-550" />
            <span>Telemetry streams on host standard pipes.</span>
          </div>
        </div>

        {/* Windows UI Conversion Spotlight */}
        <div className="p-5 rounded-2xl glass-panel-card border border-blue-500/10 shadow-card flex flex-col justify-between">
          <div className="space-y-2">
            <div className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-mono font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/20">
              WPF IMPLEMENTATION TIP
            </div>
            <h4 className="text-sm font-semibold text-white">
              WPF Border CornerRadius Layouts
            </h4>
            <p className="text-xs text-neutral-300 leading-relaxed font-sans">
              Use custom <code className="font-mono bg-white/5 px-1 py-0.5 rounded text-blue-300">Border</code> elements over typical styling grids to mimic this Win11 high-contrast panel curvature.
            </p>
          </div>
          <div className="pt-3 border-t border-white/5 flex items-center justify-between">
            <span className="text-[10px] font-mono text-neutral-400">Control Class: CustomPanel.xaml</span>
            <span className="text-xs text-blue-400 font-semibold flex items-center gap-1 cursor-pointer hover:text-blue-300 transition-colors">
              Read XAML Spec <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>

      </div>

      {/* Quick launch grid panel */}
      <div className="p-5 rounded-2xl glass-panel-card shadow-card space-y-3">
        <div className="flex justify-between items-center">
          <h3 className="text-sm font-bold tracking-wider text-neutral-300 uppercase">
            Active Workspace Sandbox
          </h3>
          <span className="text-xs text-neutral-400">Click a workspace to launch instant bash shell simulator</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {workspaces.map((workspace) => (
            <div 
              key={workspace.id}
              onClick={() => onNavigate('workspaces')}
              className="flex items-center justify-between p-3 rounded-xl bg-white/[0.03] border border-white/5 hover:bg-white/[0.07] hover:border-white/10 transition-all cursor-pointer group"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-2 h-2 rounded-full bg-emerald-400 shrink-0"></div>
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-white truncate group-hover:text-blue-400 transition-colors">{workspace.name}</div>
                  <div className="text-[10px] text-neutral-500 font-mono truncate">{workspace.path}</div>
                </div>
              </div>
              <Terminal className="w-3.5 h-3.5 text-neutral-400 group-hover:text-emerald-400 transition-colors shrink-0" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

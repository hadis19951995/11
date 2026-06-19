import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  Terminal, 
  FolderOpen, 
  Trash2, 
  Play, 
  RefreshCw, 
  AlertTriangle, 
  UserPlus, 
  LayoutGrid, 
  List, 
  X,
  ExternalLink,
  ChevronRight,
  ShieldAlert,
  FolderClosed
} from 'lucide-react';
import { Workspace } from '../types';

interface WorkspacesScreenProps {
  workspaces: Workspace[];
  onRemoveWorkspace: (id: string) => void;
  onNavigate: (screen: 'dashboard' | 'wizard' | 'workspaces' | 'updates') => void;
}

export default function WorkspacesScreen({ workspaces, onRemoveWorkspace, onNavigate }: WorkspacesScreenProps) {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Ready' | 'Update Available'>('All');
  const [viewMode, setViewMode] = useState<'table' | 'cards'>('table');

  // Terminal Simulator states
  const [activeConsoleWs, setActiveConsoleWs] = useState<Workspace | null>(null);
  const [consoleLogs, setConsoleLogs] = useState<string[]>([]);
  const [consoleIsRunning, setConsoleIsRunning] = useState<boolean>(false);

  // Toast notifications states
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Delete selector modal states
  const [deleteCandidate, setDeleteCandidate] = useState<Workspace | null>(null);

  // Filter logic
  const filteredWorkspaces = workspaces.filter(ws => {
    const matchesSearch = ws.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          ws.path.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          ws.components.join(' ').toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' ? true : ws.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Launch console function
  const handleLaunchConsole = (ws: Workspace) => {
    setActiveConsoleWs(ws);
    setConsoleIsRunning(true);
    setConsoleLogs([
      `[SHELL] Initializing Hadi development sandboxed node container for "${ws.name}"...`,
      `[ENV] Loading target terminal environment variables of system configuration PATH...`,
      `[ENV] MAPPED: BIN_DIR="${ws.path}\\bin"`,
      `[ENV] MAPPED: PORT=3000 (Local ingress proxy active)`,
      `[SHELL] Spinning compiler container... [OK]`,
      `[PROCESS] Booting local toolchain...`
    ]);

    const componentLogs: { [key: string]: string[] } = {
      'Node': [
        `$ npm run dev`,
        `> start-dev-stack@1.0.0 dev`,
        `> vite`,
        `  VITE v6.2.3  ready in 324 ms`,
        `  ➜  Local:   http://localhost:3000/`,
        `  ➜  Network: use --host to expose`,
        `  [vite] monitoring workspace filesystem edits...`
      ],
      'Python': [
        `$ pipenv shell`,
        `  Spawning virtual environment container... [OK]`,
        `$ python entrypoint.py`,
        `  [INFO] Mounting CUDA resources with standard host pipeline...`,
        `  [INFO] Initialized local Jupyter Tensor core. Spark server active on http://127.0.0.1:8888/`
      ],
      'Rust': [
        `$ cargo build --release`,
        `   Compiling core-runtime-engine v0.1.0`,
        `   Finished release [optimized] target(s) in 2.14s`,
        `$ ./target/release/core-runtime-engine`,
        `  [SYS] Rust native daemon running on port 3000. PID #5580.`
      ]
    };

    // Find custom logged lists depending on components
    const matchedComponent = ws.components.find(c => componentLogs[c]) || 'Node';
    const logsToInject = componentLogs[matchedComponent] || componentLogs['Node'];

    logsToInject.forEach((line, index) => {
      setTimeout(() => {
        setConsoleLogs(prev => [...prev, line]);
      }, (index + 1) * 600);
    });
  };

  // Toast manager
  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  // Open directory mock
  const handleOpenFolder = (path: string) => {
    triggerToast(`opened file explorer at location path: "${path}"`);
  };

  // Delete workspace
  const confirmDelete = () => {
    if (deleteCandidate) {
      onRemoveWorkspace(deleteCandidate.id);
      triggerToast(`Successfully removed workspace folder label: "${deleteCandidate.name}"`);
      setDeleteCandidate(null);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Toast Notification HUD */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-4 right-4 z-50 p-3.5 rounded-lg bg-neutral-900 border border-emerald-500/30 text-emerald-400 text-xs shadow-fluent flex items-center gap-2.5 max-w-sm"
          >
            <FolderOpen className="w-4 h-4 text-emerald-400" />
            <span className="font-semibold">{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header and Controls Row */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-xl font-display font-medium text-white">Registered Workspace Hub</h2>
          <p className="text-xs text-neutral-300">Launch shell runtimes, explore active directories, and perform node pruning audits dynamically.</p>
        </div>

        <button 
          onClick={() => onNavigate('wizard')}
          className="self-start md:self-auto px-5 py-2.5 bg-blue-600 hover:bg-blue-500 transition-all text-white font-bold text-xs rounded-xl flex items-center gap-2 cursor-pointer shadow-lg hover:shadow-blue-500/15 uppercase tracking-wide"
        >
          <UserPlus className="w-4 h-4" /> Add New Workspace Node
        </button>
      </div>

      {/* Search and Filters Segment */}
      <div className="p-4 rounded-xl glass-panel shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3.5">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 flex-1 max-w-xl">
          {/* Live Search */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input 
              type="text"
              placeholder="Filter by label pathways, dependencies keywords..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3.5 py-2 rounded-xl text-xs placeholder-neutral-500 text-white focus:outline-none transition-all glass-input"
              id="ws-search-input"
            />
          </div>

          {/* Status Pills */}
          <div className="flex rounded-xl bg-white/5 p-1 border border-white/5">
            {(['All', 'Ready', 'Update Available'] as const).map((pill) => (
              <button
                key={pill}
                onClick={() => setStatusFilter(pill)}
                className={`px-3 py-1.5 rounded-lg text-[10px] uppercase font-mono tracking-wider transition-all cursor-pointer ${
                  statusFilter === pill 
                    ? 'bg-blue-600/20 text-blue-300 border border-blue-500/20 font-semibold' 
                    : 'text-neutral-450 hover:text-white border border-transparent'
                }`}
              >
                {pill === 'Update Available' ? 'Update Required' : pill}
              </button>
            ))}
          </div>
        </div>

        {/* View Mode Grid/List selectors */}
        <div className="flex items-center gap-1 bg-white/5 border border-white/5 p-1 rounded-xl shrink-0 select-none self-end sm:self-auto">
          <button 
            onClick={() => setViewMode('table')}
            className={`p-1.5 rounded-lg transition-colors cursor-pointer ${viewMode === 'table' ? 'bg-white/10 text-white' : 'text-neutral-505 hover:text-neutral-300'}`}
          >
            <List className="w-3.5 h-3.5" />
          </button>
          <button 
            onClick={() => setViewMode('cards')}
            className={`p-1.5 rounded-lg transition-colors cursor-pointer ${viewMode === 'cards' ? 'bg-white/10 text-white' : 'text-neutral-505 hover:text-neutral-300'}`}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* WORKSPACE DIRECTORY DISPLAY LAYER */}
      {filteredWorkspaces.length === 0 ? (
        <div className="flex flex-col items-center justify-center p-12 text-center rounded-xl glass-panel shadow-card min-h-[220px]">
          <FolderClosed className="w-12 h-12 text-neutral-600 mb-3" />
          <h3 className="text-sm font-semibold text-white">No active workspaces matched filters</h3>
          <p className="text-xs text-neutral-400 mt-1 max-w-sm">
            Try adjusting your search criteria or create a fresh toolchain using the Setup Installation wizard.
          </p>
        </div>
      ) : viewMode === 'table' ? (
        
        /* TABLE GRID FORMAT */
        <div className="overflow-x-auto rounded-2xl glass-panel shadow-card">
          <table className="w-full text-left border-collapse min-w-[700px]">
            <thead>
              <tr className="bg-white/[0.02] border-b border-panel-border text-[10px] font-bold tracking-wider text-neutral-350 font-mono uppercase">
                <th className="py-3 px-4">Local Node Sandbox</th>
                <th className="py-3 px-4">FileSystem Pathway</th>
                <th className="py-3 px-4">Compliance Status</th>
                <th className="py-3 px-4">Active Toolchains</th>
                <th className="py-3 px-4">Size</th>
                <th className="py-3 px-4 text-right">Interactive Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-xs text-neutral-300">
              {filteredWorkspaces.map((ws) => (
                <tr key={ws.id} className="hover:bg-white/[0.03] transition-colors">
                  <td className="py-3.5 px-4 font-semibold text-white">
                    {ws.name}
                  </td>
                  <td className="py-3.5 px-4 font-mono text-[11px] text-neutral-400">
                    {ws.path}
                  </td>
                  <td className="py-3.5 px-4">
                    {ws.status === 'Installed' && (
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-mono font-medium bg-blue-500/10 text-blue-400 border border-blue-500/20">
                        Installed
                      </span>
                    )}
                    {ws.status === 'Ready' && (
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-mono font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                        Ready
                      </span>
                    )}
                    {ws.status === 'Update Available' && (
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-mono font-medium bg-amber-500/10 text-amber-400 border border-amber-500/20">
                        Updates Required
                      </span>
                    )}
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="flex flex-wrap gap-1">
                      {ws.components.map((item, idx) => (
                        <span key={idx} className="bg-white/10 text-neutral-300 text-[10px] px-1.5 py-0.2 rounded border border-white/5 font-mono">
                          {item}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="py-3.5 px-4 font-mono text-neutral-400">
                    {ws.sizeGb} GB
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button 
                        onClick={() => handleLaunchConsole(ws)}
                        className="px-2.5 py-1.5 bg-emerald-500/15 hover:bg-emerald-500 text-emerald-400 hover:text-black font-semibold text-[10px] rounded-md flex items-center gap-1 transition-all cursor-pointer border border-emerald-500/10"
                        title="Launch Interactive Terminal"
                        id={`ws-launch-btn-${ws.id}`}
                      >
                        <Play className="w-3 h-3 fill-current" /> Launch
                      </button>
                      <button 
                        onClick={() => handleOpenFolder(ws.path)}
                        className="px-2.5 py-1.5 bg-white/5 hover:bg-white/10 text-neutral-300 hover:text-white text-[10px] rounded-md flex items-center gap-1 transition-all cursor-pointer border border-white/5"
                        title="Explore Folder Path"
                      >
                        <FolderOpen className="w-3 h-3" /> Explore
                      </button>
                      <button 
                        onClick={() => setDeleteCandidate(ws)}
                        className="p-1.5 bg-red-500/15 hover:bg-red-650 text-red-400 hover:text-white rounded-md transition-all cursor-pointer border border-red-500/10"
                        title="Deregister Workspace Node"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        
        /* CARD FORMAT GRID */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredWorkspaces.map((ws) => (
            <div 
              key={ws.id}
              className="p-4 rounded-2xl glass-panel-card shadow-card flex flex-col justify-between h-[190px] relative overflow-hidden group hover:border-blue-500/30 transition-all cursor-pointer"
            >
              <div className="space-y-2">
                <div className="flex justify-between items-start gap-2">
                  <h3 className="text-sm font-semibold text-white tracking-tight">{ws.name}</h3>
                  {ws.status === 'Ready' ? (
                    <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[9px] font-mono px-1.5 py-0.2 rounded shrink-0">
                      Ready
                    </span>
                  ) : ws.status === 'Installed' ? (
                    <span className="bg-blue-500/10 text-blue-400 border border-blue-500/20 text-[9px] font-mono px-1.5 py-0.2 rounded shrink-0">
                      Installed
                    </span>
                  ) : (
                    <span className="bg-amber-500/10 text-amber-400 border border-amber-500/20 text-[9px] font-mono px-1.5 py-0.2 rounded shrink-0">
                      Update Req.
                    </span>
                  )}
                </div>
                
                <p className="text-[10px] text-neutral-500 font-mono truncate">{ws.path}</p>

                <div className="flex flex-wrap gap-1 pt-1">
                  {ws.components.map((item, idx) => (
                    <span key={idx} className="bg-white/10 text-neutral-300 border border-white/5 text-[10px] px-1.5 py-0.2 rounded font-mono">
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-white/5 flex items-center justify-between">
                <span className="text-[10px] font-mono text-neutral-400">{ws.sizeGb} GB allocation</span>
                
                <div className="flex items-center gap-1">
                  <button 
                    onClick={() => handleLaunchConsole(ws)}
                    className="p-1.5 bg-emerald-500/15 hover:bg-emerald-500 text-emerald-400 hover:text-black rounded-md transition-all cursor-pointer border border-emerald-500/10"
                    title="Launch Container Console"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                  </button>
                  <button 
                    onClick={() => handleOpenFolder(ws.path)}
                    className="p-1.5 bg-white/5 hover:bg-white/10 text-neutral-305 hover:text-white rounded-md transition-all cursor-pointer border border-white/5"
                    title="Explore Local Paths"
                  >
                    <FolderOpen className="w-3.5 h-3.5" />
                  </button>
                  <button 
                    onClick={() => setDeleteCandidate(ws)}
                    className="p-1.5 bg-red-500/15 hover:bg-red-650 text-red-505 hover:text-white rounded-md transition-all cursor-pointer border border-red-500/10"
                    title="Deregister"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* FLOATING INTERACTIVE TERMINAL SIMULATOR FRAME */}
      <AnimatePresence>
        {activeConsoleWs && (
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 15 }}
            className="rounded-2xl border border-white/10 glass-panel bg-black/45 shadow-fluent overflow-hidden flex flex-col h-[280px] font-mono"
            id="workspace-shell-emulator"
          >
            {/* Console Control Header */}
            <div className="bg-white/5 border-b border-panel-border px-4 py-2.5 flex items-center justify-between text-xs text-neutral-350">
              <div className="flex items-center gap-2">
                <Terminal className="text-emerald-400 w-4 h-4" />
                <span>Active Console Shell:</span>
                <span className="text-white font-bold">{activeConsoleWs.name}</span>
                <span className="bg-white/10 border border-white/5 px-2 py-0.5 rounded text-[10px] text-neutral-300">{activeConsoleWs.path}</span>
              </div>
              
              <div className="flex items-center gap-2">
                {consoleIsRunning && (
                  <span className="flex items-center gap-1 text-[10px] text-emerald-400 select-none">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span> Live Standard Out Stream
                  </span>
                )}
                <button 
                  onClick={() => handleLaunchConsole(activeConsoleWs)}
                  className="px-2 py-0.5 bg-white/10 hover:bg-white/20 text-neutral-200 text-[10px] rounded flex items-center gap-1 cursor-pointer transition-colors"
                >
                  <RefreshCw className="w-3 h-3" /> Re-start Shell
                </button>
                <button 
                  onClick={() => setActiveConsoleWs(null)}
                  className="p-1 hover:bg-white/10 rounded text-neutral-400 hover:text-white cursor-pointer transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Console Code View */}
            <div className="flex-1 p-3.5 overflow-y-auto text-[11px] space-y-1 text-neutral-300">
              {consoleLogs.map((log, index) => {
                const isCmd = log.startsWith('$');
                const isVite = log.includes('vite') || log.includes('VITE');
                let cl = 'text-neutral-300';
                if (isCmd) cl = 'text-blue-400 font-bold';
                else if (isVite) cl = 'text-yellow-400';
                else if (log.includes('[ENV]')) cl = 'text-purple-400';
                else if (log.includes('[SHELL]')) cl = 'text-neutral-550';
                else if (log.includes('ready') || log.includes('normal')) cl = 'text-emerald-400';

                return (
                  <div key={index} className="leading-relaxed">
                    <span className="text-neutral-600 select-none mr-2">{(index + 1).toString().padStart(2, '0')}:</span>
                    <span className={cl}>{log}</span>
                  </div>
                )
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FLUENT DISMISS RE-CONFIRM MODAL */}
      <AnimatePresence>
        {deleteCandidate && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDeleteCandidate(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="glass-panel border-red-500/35 max-w-sm w-full p-6 rounded-2xl text-neutral-300 z-10 shadow-fluent space-y-4"
              id="ws-delete-modal"
            >
              <div className="flex items-center gap-2.5 text-red-400">
                <ShieldAlert className="w-5 h-5 shrink-0" />
                <h3 className="font-display font-semibold text-white">Deregister Sandbox File path?</h3>
              </div>

              <p className="text-xs text-neutral-400 leading-relaxed">
                Are you sure you want to remove <span className="text-white font-semibold font-mono">"{deleteCandidate.name}"</span> from your registered Hadi indices?
              </p>
              
              <div className="p-3 rounded-xl bg-black/40 border border-white/5 text-[10px] text-amber-405/90 leading-normal">
                <span className="font-bold block mb-0.5">⚠️ ATTENTION:</span> This deregisters the path indicator from Hadi control manager. It will not delete your physical local source code or workspace files.
              </div>

              <div className="flex justify-end gap-2 pt-1">
                <button 
                  onClick={() => setDeleteCandidate(null)}
                  className="px-3 py-1.5 bg-white/5 hover:bg-white/10 text-neutral-200 text-xs font-semibold rounded-lg cursor-pointer transition-colors"
                >
                  Cancel
                </button>
                <button 
                  onClick={confirmDelete}
                  className="px-3 py-1.5 bg-red-600 hover:bg-red-500 active:bg-red-700 text-white text-xs font-semibold rounded-lg cursor-pointer transition-colors"
                  id="ws-delete-confirm-btn"
                >
                  Deregister Now
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}

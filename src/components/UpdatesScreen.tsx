import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Download, 
  Sparkles, 
  ExternalLink, 
  CheckCircle2, 
  FileText, 
  History, 
  ArrowRight,
  RefreshCcw,
  Clock,
  Settings,
  XSquare,
  AlertCircle
} from 'lucide-react';

interface UpdatesScreenProps {
  onUpdateCompleted: () => void;
}

export default function UpdatesScreen({ onUpdateCompleted }: UpdatesScreenProps) {
  const [downloadStep, setDownloadStep] = useState<'idle' | 'downloading' | 'applying' | 'done'>('idle');
  const [progressVal, setProgressVal] = useState<number>(0);
  const [updateDismissed, setUpdateDismissed] = useState<boolean>(false);

  // Simulated update runner
  const runUpdateSequence = () => {
    setDownloadStep('downloading');
    setProgressVal(0);

    const timer = setInterval(() => {
      setProgressVal((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setDownloadStep('applying');
          
          setTimeout(() => {
            setDownloadStep('done');
            onUpdateCompleted();
          }, 1500);

          return 100;
        }
        return prev + 10;
      });
    }, 180);
  };

  return (
    <div className="space-y-6">
      
      {/* Title Header */}
      <div>
        <h2 className="text-xl font-display font-medium text-white">Software Update Cockpit</h2>
        <p className="text-xs text-neutral-300">Manage client updates, review detailed release notes logs, and synchronize server patch packages.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Latest Version Status Card (Column 2x) */}
        <div className="lg:col-span-2 space-y-6">
          <AnimatePresence mode="wait">
            {!updateDismissed && downloadStep !== 'done' ? (
              <motion.div 
                key="update-banner"
                initial={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="p-6 rounded-2xl glass-panel border-amber-500/25 bg-amber-950/10 shadow-fluent relative overflow-hidden space-y-4"
              >
                <div className="absolute top-0 right-0 w-48 h-48 bg-amber-500/5 rounded-full blur-3xl pointer-events-none"></div>
                
                <div className="flex items-start justify-between">
                  <div className="flex gap-3">
                    <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/15">
                      <Sparkles className="w-5 h-5 text-amber-400" />
                    </div>
                    <div>
                      <div className="text-xs text-amber-400 font-bold tracking-wider font-mono">STABLE UPDATE DETECTED</div>
                      <h3 className="text-lg font-display font-semibold text-white mt-0.5">Hadi Suite v2.5.2 LTS is available</h3>
                      <p className="text-xs text-neutral-300 mt-1">Recommended update includes shell configuration optimizers, VS Code tasks automation, and system path correction engines.</p>
                    </div>
                  </div>
                  <span className="text-xs text-neutral-400 bg-white/5 px-2.5 py-1 rounded-lg border border-white/5 font-mono">Build #8198</span>
                </div>

                {downloadStep === 'idle' ? (
                  <div className="flex flex-wrap items-center gap-2.5 pt-2">
                    <button 
                      onClick={runUpdateSequence}
                      className="px-5 py-2.5 bg-amber-600 hover:bg-amber-500 active:bg-amber-700 text-white font-bold text-xs rounded-xl flex items-center gap-2 cursor-pointer transition-all shadow-md focus:outline-none uppercase tracking-wide"
                      id="update-download-btn"
                    >
                      <Download className="w-3.5 h-3.5" /> Download & Install Service Pack
                    </button>
                    <button 
                      onClick={() => setUpdateDismissed(true)}
                      className="px-4 py-2 bg-white/5 hover:bg-white/10 text-neutral-200 text-xs font-semibold rounded-xl border border-white/5 cursor-pointer transition-all"
                      id="update-dismiss-btn"
                    >
                      Skip Version
                    </button>
                    <a 
                      href="https://github.com" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-neutral-450 hover:text-white text-xs font-medium inline-flex items-center gap-1.5 ml-2 transition-colors"
                    >
                      Complete Log GitHub <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                ) : downloadStep === 'downloading' ? (
                  <div className="space-y-2 pt-2">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-neutral-300 flex items-center gap-1.5 font-mono">
                        <Download className="w-4 h-4 text-amber-405 animate-bounce" /> Downloading archive packages...
                      </span>
                      <span className="text-amber-400 font-mono font-bold">{progressVal}%</span>
                    </div>
                    <div className="h-2.5 w-full bg-white/5 border border-white/5 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-amber-500 to-amber-400 rounded-full transition-all duration-150 shadow-sm" style={{ width: `${progressVal}%` }}></div>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center gap-3 pt-2 text-xs text-amber-300/95 font-mono">
                    <RefreshCcw className="w-4 h-4 text-amber-400 animate-spin" />
                    <span>Applying local bundle configurations... Re-mapping CLI environmental paths.</span>
                  </div>
                )}
              </motion.div>
            ) : (
              <motion.div 
                key="system-up-to-date"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="p-6 rounded-2xl glass-panel border-emerald-500/25 bg-emerald-950/5 shadow-fluent flex items-center gap-4"
              >
                <div className="p-3.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/10">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-white">System Fully Compliant & Up to Date</h3>
                  <p className="text-xs text-neutral-355 mt-0.5">Hadi Desktop suite CLI is matching the absolute latest stable release standard on global repositories.</p>
                  <div className="flex gap-4 mt-2.5 text-[11px] text-neutral-400 font-mono">
                    <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-neutral-500" /> Inspected: Today at 07:50 AM</span>
                    <span className="text-emerald-400 font-bold">Version: 2.5.2-Stable (Current)</span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Detailed Release Notes */}
          <div className="p-6 rounded-2xl glass-panel shadow-sm space-y-4">
            <h3 className="text-sm font-semibold tracking-wide text-neutral-300 uppercase flex items-center gap-2">
              <FileText className="w-4 h-4 text-blue-400" /> Feature Release Changelog v2.5.2-Stable
            </h3>
            
            <div className="space-y-4 text-xs leading-relaxed text-neutral-300 max-h-[350px] overflow-y-auto pr-1">
              <div className="space-y-1">
                <h4 className="font-semibold text-white flex items-center gap-1.5 text-xs text-blue-300">
                  🚀 Automatic Workspace Profile Syncer
                </h4>
                <p className="text-neutral-400 pl-4">
                  Integrated automatic <code className="font-mono bg-white/10 border border-white/5 px-1.5 py-0.5 rounded text-neutral-200">.vscode/settings.json</code> injection routines. Instantly mirrors recommended compiler profiles and target path mapping arrays upon folder initialization.
                </p>
              </div>

              <div className="space-y-1">
                <h4 className="font-semibold text-white flex items-center gap-1.5 text-xs text-blue-300">
                  🔧 Path Sanitation Enhancements
                </h4>
                <p className="text-neutral-400 pl-4">
                  Resolves standard UNC filesystem parsing errors when deploying isolated nodes on remote file shares, administrative volumes, or partitioned drives with spaces in label paths.
                </p>
              </div>

              <div className="space-y-1">
                <h4 className="font-semibold text-white flex items-center gap-1.5 text-xs text-blue-300">
                  💨 Faster Package Extraction Pipelines
                </h4>
                <p className="text-neutral-400 pl-4">
                  Re-factored tarball chunk streams allocation strategy. Decreased initial extraction times for bulky Runtimes like Node.js or Rust compiler modules by up to 28% through parallel thread buffers.
                </p>
              </div>

              <div className="space-y-1">
                <h4 className="font-semibold text-white flex items-center gap-1.5 text-xs text-blue-300">
                  🛡️ Local Proxy Server Bypass
                </h4>
                <p className="text-neutral-400 pl-4">
                  Configured environment variable templates to ignore external localhost mapping variables when starting standard internal web sockets servers, avoiding CORS errors in secure mock containers.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* System Settings & History (Column 1x) */}
        <div className="space-y-6">
          {/* History log block */}
          <div className="p-6 rounded-2xl glass-panel shadow-sm space-y-4">
            <h3 className="text-sm font-semibold tracking-wide text-neutral-300 uppercase flex items-center gap-2">
              <History className="w-4 h-4 text-blue-400" /> Installer Version History
            </h3>

            <div className="space-y-3 font-mono text-xs">
              <div className="pb-3 border-b border-white/5 space-y-1">
                <div className="flex justify-between font-bold text-white">
                  <span>v2.4.0 (Base)</span>
                  <span className="text-neutral-450 text-[10px]">June 2026</span>
                </div>
                <p className="text-[10px] text-neutral-400 leading-normal">Implemented initial core wizard installer, searchable index registry panel, and standalone console wrappers.</p>
              </div>

              <div className="pb-3 border-b border-white/5 space-y-1">
                <div className="flex justify-between font-bold text-neutral-300">
                  <span>v2.3.1-Beta</span>
                  <span className="text-neutral-450 text-[10px]">May 2026</span>
                </div>
                <p className="text-[10px] text-neutral-500 leading-normal">Optimized terminal sandbox feedback output logic, resolved dry run folder access violations.</p>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between font-bold text-neutral-400">
                  <span>v2.2.0</span>
                  <span className="text-neutral-450 text-[10px]">April 2026</span>
                </div>
                <p className="text-[10px] text-neutral-500 leading-normal">Delivered multi-threaded system extraction binary buffers, and standard disk requirements analyzers.</p>
              </div>
            </div>
          </div>

          {/* Update Settings card */}
          <div className="p-6 rounded-2xl glass-panel shadow-sm space-y-4">
            <h3 className="text-sm font-semibold tracking-wide text-neutral-300 uppercase flex items-center gap-2">
              <Settings className="w-4 h-4 text-neutral-450" /> Channel Settings
            </h3>
            
            <div className="space-y-3.5 text-xs">
              <div className="space-y-1.5">
                <span className="text-neutral-400 block font-medium">Update Channel Feed</span>
                <select className="w-full px-3 py-2 rounded-xl text-xs text-white focus:outline-none glass-input select-none">
                  <option>Stable Channel (Recommended)</option>
                  <option>Development Nightlies</option>
                  <option>Beta Release Candidates</option>
                </select>
              </div>

              <div className="space-y-2 pt-1">
                <div className="flex items-center gap-2.5">
                  <input type="checkbox" defaultChecked className="rounded border-neutral-700 bg-neutral-900 text-blue-600 focus:ring-0 focus:ring-offset-0 focus:outline-none w-3.5 h-3.5 accent-blue-600 cursor-pointer" id="check-auto-up" />
                  <label htmlFor="check-auto-up" className="text-neutral-300 text-xs cursor-pointer selection:bg-transparent">Check for updates daily</label>
                </div>
                <div className="flex items-center gap-2.5">
                  <input type="checkbox" className="rounded border-neutral-700 bg-neutral-900 text-blue-600 focus:ring-0 focus:ring-offset-0 focus:outline-none w-3.5 h-3.5 accent-blue-600 cursor-pointer" id="dl-auto-up" />
                  <label htmlFor="dl-auto-up" className="text-neutral-300 text-xs cursor-pointer selection:bg-transparent">Pull assets automatically</label>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

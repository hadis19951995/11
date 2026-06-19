import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Folder, 
  Layers, 
  CheckSquare, 
  Square, 
  ArrowLeft, 
  ArrowRight, 
  Terminal, 
  FileCheck, 
  CheckCircle2, 
  Loader2, 
  ChevronRight,
  HardDrive,
  Network,
  Play
} from 'lucide-react';
import { ComponentItem, Workspace } from '../types';

interface WizardScreenProps {
  onCancel: () => void;
  onAddWorkspace: (newWorkspace: Workspace) => void;
}

const AVAILABLE_COMPONENTS: ComponentItem[] = [
  { id: 'node', name: 'Node.js Development Engine', category: 'Runtime', description: 'Includes Node LTS runtime, npm binary, Corepack, and global path directories setup.', sizeGb: 0.8, recommended: true },
  { id: 'python', name: 'Python Anaconda Sandbox', category: 'Runtime', description: 'Standard Python interpreter, pip setup, preloaded virtualenv tool, and custom standard paths.', sizeGb: 1.2, recommended: true },
  { id: 'git', name: 'Git versioning & OpenSSH CLI', category: 'VCS', description: 'Core git utility, Git LFS filter, credential helper integration, and OpenSSH keys builder.', sizeGb: 0.25, recommended: true },
  { id: 'rust', name: 'Rust Crate SDK Toolchain', category: 'Compiler', description: 'Includes rustc compiler, cargo package builder, rustup selector, and standard library components.', sizeGb: 2.1, recommended: false },
  { id: 'vscode', name: 'VS Code Native Workspace integration', category: 'IDE Configuration', description: 'Pre-configures local project schemas (.vscode/settings.json, recommended plugins lists).', sizeGb: 0.1, recommended: true },
];

export default function WizardScreen({ onCancel, onAddWorkspace }: WizardScreenProps) {
  // Wizard state machine
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [workspaceName, setWorkspaceName] = useState<string>('My Development Sandbox');
  const [folderPath, setFolderPath] = useState<string>('C:\\HadiWorkspaces\\my-dev-sandbox');
  const [selectedComponents, setSelectedComponents] = useState<string[]>(
    AVAILABLE_COMPONENTS.filter(c => c.recommended).map(c => c.id)
  );

  // Dry run simulation terminal logs
  const [showDryRun, setShowDryRun] = useState<boolean>(false);
  const [dryRunLogs, setDryRunLogs] = useState<string[]>([]);
  const [dryRunning, setDryRunning] = useState<boolean>(false);

  // Install screen states
  const [installProgress, setInstallProgress] = useState<number>(0);
  const [installStatus, setInstallStatus] = useState<string>('Initializing extraction target stream...');
  const [installLogs, setInstallLogs] = useState<string[]>([]);

  // Calculate total space needed
  const totalSizeGb = AVAILABLE_COMPONENTS
    .filter(c => selectedComponents.includes(c.id))
    .reduce((acc, curr) => acc + curr.sizeGb, 0);

  // Browse simulator
  const handleBrowseFolder = () => {
    const randomSuffix = Math.floor(Math.random() * 900) + 100;
    const paths = [
      `C:\\HadiWorkspaces\\dev-sandbox-${randomSuffix}`,
      `D:\\Development\\Environment-${randomSuffix}`,
      `C:\\Projects\\DevTools-Host-${randomSuffix}`,
    ];
    const picked = paths[Math.floor(Math.random() * paths.length)];
    setFolderPath(picked);
  };

  // Run simulated dry run check
  const startDryRun = () => {
    setDryRunning(true);
    setShowDryRun(true);
    setDryRunLogs(['[Hadi-CLI] Starting installation dry-run compilation checks...']);

    const checkLog = (msg: string, delay: number) => {
      setTimeout(() => {
        setDryRunLogs(prev => [...prev, msg]);
      }, delay);
    };

    checkLog(`[Hadi-CLI] Target installation folder validated: "${folderPath}"`, 400);
    checkLog(`[DISK-CHECK] Verifying space requirements: ${totalSizeGb.toFixed(2)} GB needed...`, 800);
    checkLog(`[DISK-CHECK] Total free pagefile sectors disk space on host C:\\ is 84.62 GB. [OK]`, 1200);
    checkLog(`[PERM-CHECK] Checking local administrator and filesystem writing permissions... [OK]`, 1600);
    checkLog(`[NETWORK] Pinging global package registry server keys for secure validation... [OK]`, 2000);
    checkLog(`[Hadi-CLI] Compilation Dryrun completed. All checks passed with 100% compliance. Setup binary is ready.`, 2400);

    setTimeout(() => {
      setDryRunning(false);
    }, 2500);
  };

  // Run actual installation simulation
  const startInstallation = () => {
    setCurrentStep(4);
    setInstallProgress(0);
    setInstallLogs(['[Hadi-CLI] Starting workspace engine deployment...']);

    const statuses = [
      { log: '[STEP 1/5] Creating local parent workspaces folder...', pct: 15, status: 'Setting up directory tree directories...' },
      { log: '[STEP 2/5] Fetching tarball binaries archives from CDN mirror...', pct: 35, status: 'Downloading component packages streams...' },
      { log: '[STEP 3/5] Extracting executable packages dependencies locally...', pct: 60, status: 'Extracting libraries files and variables...' },
      { log: '[STEP 4/5] Injecting local workspace workspace registry configurations...', pct: 85, status: 'Linking local bin paths config registries...' },
      { log: '[STEP 5/5] Executing smoke testing scripts and configuration profiles...', pct: 98, status: 'Performing target workspace verification build tests...' },
      { log: '[Hadi-CLI] Workspace launched successfully with exit code [0_NORMAL]!', pct: 100, status: 'Deployment fully completed. Ready for active code deployment!' }
    ];

    statuses.forEach((entry, idx) => {
      setTimeout(() => {
        setInstallProgress(entry.pct);
        setInstallStatus(entry.status);
        setInstallLogs(prev => [...prev, entry.log]);
        
        if (entry.pct === 100) {
          // Finished. Save Workspace!
          const newWorkspace: Workspace = {
            id: 'ws-' + Date.now(),
            name: workspaceName,
            path: folderPath,
            status: 'Ready',
            version: '1.0.0-R1',
            lastLaunched: 'Never',
            components: AVAILABLE_COMPONENTS
              .filter(c => selectedComponents.includes(c.id))
              .map(c => c.name.split(' ')[0]),
            sizeGb: Number(totalSizeGb.toFixed(1))
          };
          onAddWorkspace(newWorkspace);
          setCurrentStep(5);
        }
      }, (idx + 1) * 1200);
    });
  };

  const toggleComponent = (id: string) => {
    if (selectedComponents.includes(id)) {
      setSelectedComponents(selectedComponents.filter(c => c !== id));
    } else {
      setSelectedComponents([...selectedComponents, id]);
    }
  };

  return (
    <div className="rounded-2xl glass-panel shadow-fluent p-6 relative overflow-hidden flex flex-col min-h-[500px]">
      
      {/* Title & Static Breadcrumb */}
      <div className="flex justify-between items-start pb-4 border-b border-white/5 mb-6">
        <div>
          <div className="flex items-center gap-1.5 text-xs text-neutral-400 font-mono mb-1">
            <span>Hadi Manager</span>
            <ChevronRight className="w-3 h-3 text-neutral-600" />
            <span className="text-blue-400">New Setup Wizard</span>
          </div>
          <h2 className="text-xl font-display font-medium text-white">
            Workspace Installer Configuration
          </h2>
        </div>
        <button 
          onClick={onCancel}
          className="text-xs text-neutral-300 hover:text-white px-3.5 py-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors cursor-pointer border border-white/5"
        >
          Cancel Wizard
        </button>
      </div>

      {/* STEP INDICATORS BAR */}
      <div className="flex items-center justify-between mb-8 max-w-4xl mx-auto w-full px-2">
        {[
          { num: 1, label: 'Select Folder' },
          { num: 2, label: 'Components' },
          { num: 3, label: 'Confirm' },
          { num: 4, label: 'Install' },
          { num: 5, label: 'Ready' }
        ].map((s) => {
          const isActive = currentStep === s.num;
          const isCompleted = currentStep > s.num;
          return (
            <div key={s.num} className="flex items-center flex-1 last:flex-none">
              <div className="flex flex-col items-center relative">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-mono text-xs font-semibold border transition-all ${
                  isCompleted 
                    ? 'bg-blue-600 border-blue-500 text-white shadow-fluent' 
                    : isActive 
                    ? 'bg-blue-950/40 border-blue-500 text-blue-300 shadow-[0_0_15px_rgba(37,99,235,0.4)]' 
                    : 'bg-white/5 border-white/10 text-neutral-500'
                }`}>
                  {isCompleted ? '✓' : s.num}
                </div>
                <span className={`text-[11px] font-medium mt-1.5 whitespace-nowrap hidden sm:block ${
                  isActive ? 'text-blue-400 font-semibold' : isCompleted ? 'text-neutral-300' : 'text-neutral-505'
                }`}>
                  {s.label}
                </span>
              </div>
              {s.num < 5 && (
                <div className={`h-0.5 flex-1 mx-2 transition-all ${
                  isCompleted ? 'bg-blue-500' : 'bg-white/5'
                }`} />
              )}
            </div>
          )
        })}
      </div>

      {/* STEPS CONTENT SWITCH */}
      <div className="flex-1 max-w-4xl mx-auto w-full min-h-[250px] mb-6">
        <AnimatePresence mode="wait">
          
          {/* STEP 1: SELECT FOLDER & BASE SETTINGS */}
          {currentStep === 1 && (
            <motion.div 
              key="step1"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="space-y-5"
            >
              <div className="p-4 bg-blue-500/5 rounded-xl border border-blue-500/10 text-xs text-blue-300/90 leading-relaxed max-w-2xl">
                Please enter a descriptive developer label for this node. The toolchain installs relative SDK dependencies to the selected folder directory securely.
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-neutral-300">Workspace Label</label>
                  <input 
                    type="text"
                    value={workspaceName}
                    onChange={(e) => setWorkspaceName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl text-sm text-white focus:outline-none transition-all glass-input"
                    placeholder="e.g. Node Sandbox"
                    id="wizard-ws-name-input"
                  />
                  <p className="text-[10px] text-neutral-500">Human identifier useful for fast search dashboards.</p>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-semibold text-neutral-300">System Installation Path</label>
                  <div className="flex gap-2">
                    <input 
                      type="text"
                      value={folderPath}
                      onChange={(e) => setFolderPath(e.target.value)}
                      className="flex-1 px-3.5 py-2.5 rounded-xl text-xs font-mono text-white focus:outline-none transition-all glass-input"
                      id="wizard-ws-path-input"
                    />
                    <button 
                      onClick={handleBrowseFolder}
                      className="px-4 py-2.5 bg-white/5 hover:bg-white/10 text-neutral-200 text-xs font-semibold rounded-xl border border-white/5 flex items-center gap-1.5 transition-all cursor-pointer"
                      id="wizard-ws-browse-btn"
                    >
                      <Folder className="w-3.5 h-3.5" /> Browse
                    </button>
                  </div>
                  <p className="text-[10px] text-neutral-500">Must be a valid directory. Non-existent directories will be auto-provisioned.</p>
                </div>
              </div>
            </motion.div>
          )}

          {/* STEP 2: CHOOSE COMPONENTS */}
          {currentStep === 2 && (
            <motion.div 
              key="step2"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="space-y-4"
            >
              <div className="flex justify-between items-center glass-panel-card p-3 rounded-xl shadow-sm">
                <div className="flex items-center gap-2 text-xs text-neutral-300">
                  <HardDrive className="w-4 h-4 text-blue-500" />
                  <span>Total space calculation required:</span>
                  <span className="font-mono font-bold text-blue-400">{totalSizeGb.toFixed(2)} GB</span>
                </div>
                <button 
                  onClick={() => setSelectedComponents(AVAILABLE_COMPONENTS.map(c => c.id))}
                  className="text-[10px] text-blue-400 hover:text-white transition-colors uppercase font-mono cursor-pointer"
                >
                  Select All
                </button>
              </div>

              <div className="space-y-2 max-h-[290px] overflow-y-auto pr-1">
                {AVAILABLE_COMPONENTS.map((item) => {
                  const isChecked = selectedComponents.includes(item.id);
                  return (
                    <div 
                      key={item.id}
                      onClick={() => toggleComponent(item.id)}
                      className={`p-3.5 rounded-xl border transition-all cursor-pointer flex items-start gap-3.5 ${
                        isChecked 
                          ? 'bg-blue-650/15 border-blue-500/30 shadow-sm' 
                          : 'bg-white/[0.03] hover:bg-white/[0.07] border-white/5'
                      }`}
                    >
                      <div className="mt-0.5 text-blue-500 shrink-0">
                        {isChecked ? (
                          <CheckSquare className="w-4 h-4 fill-blue-500/10" />
                        ) : (
                          <Square className="w-4 h-4 text-neutral-600" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <span className={`text-xs font-semibold ${isChecked ? 'text-white font-bold' : 'text-neutral-300'}`}>
                            {item.name}
                          </span>
                          <div className="flex items-center gap-1.5 shrink-0">
                            {item.recommended && (
                              <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[9px] font-mono px-1.5 py-0.2 rounded">
                                Recommended
                              </span>
                            )}
                            <span className="bg-white/5 text-neutral-300 text-[10px] font-mono px-1.5 py-0.2 rounded border border-white/5">
                              {item.sizeGb} GB
                            </span>
                          </div>
                        </div>
                        <p className="text-[11px] text-neutral-400 mt-1">{item.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* STEP 3: CONFIRM & DRY RUN */}
          {currentStep === 3 && (
            <motion.div 
              key="step3"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="space-y-5"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Configuration Specs Column */}
                <div className="space-y-3.5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-400 font-mono">
                    Installation Specs Report
                  </h4>
                  <div className="p-4 rounded-xl glass-panel-card text-xs space-y-3 shadow-sm">
                    <div className="grid grid-cols-3 gap-1">
                      <span className="text-neutral-500">Sandbox Name:</span>
                      <span className="col-span-2 text-white font-semibold">{workspaceName}</span>
                    </div>
                    <div className="grid grid-cols-3 gap-1">
                      <span className="text-neutral-500">Destination Folder:</span>
                      <span className="col-span-2 text-white font-mono truncate">{folderPath}</span>
                    </div>
                    <div className="grid grid-cols-3 gap-1">
                      <span className="text-neutral-500">Target Scale Size:</span>
                      <span className="col-span-2 text-blue-400 font-mono font-bold">{totalSizeGb.toFixed(2)} GB</span>
                    </div>
                    <div>
                      <span className="text-neutral-500 block mb-1">Selected Tooling nodes ({selectedComponents.length}):</span>
                      <div className="flex flex-wrap gap-1">
                        {selectedComponents.map(id => {
                          const c = AVAILABLE_COMPONENTS.find(item => item.id === id);
                          return (
                            <span key={id} className="bg-white/10 text-neutral-305 px-2 py-0.5 rounded-md text-[10px] border border-white/5">
                              {c?.name.split(' ')[0]}
                            </span>
                          )
                        })}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button 
                      onClick={startDryRun}
                      className="px-4 py-2.5 bg-white/5 hover:bg-white/10 border border-white/5 text-xs font-semibold rounded-xl text-white flex items-center justify-center gap-2 transition-all cursor-pointer"
                      id="wizard-dry-run-btn"
                    >
                      <Terminal className="w-3.5 h-3.5" /> Start Dry Run Pre-Check
                    </button>
                    <p className="text-[10px] text-neutral-500 max-w-xs leading-tight">
                      Performs sandbox dry-checking without changing filesystem state.
                    </p>
                  </div>
                </div>

                {/* Dry Run Console Output Column */}
                <div className="flex flex-col h-[230px] rounded-xl bg-black/60 border border-white/5 overflow-hidden font-mono shadow-inner">
                  <div className="bg-white/5 px-3.5 py-2.5 border-b border-white/5 flex items-center justify-between text-[11px] text-neutral-400">
                    <span className="flex items-center gap-1.5">
                      <Terminal className="w-3.5 h-3.5 text-blue-450" /> Hadi-CLI Sandbox Terminal
                    </span>
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  </div>
                  
                  <div className="flex-1 p-3 text-[10px] space-y-1 overflow-y-auto text-neutral-300">
                    {showDryRun ? (
                      dryRunLogs.map((log, idx) => (
                        <div key={idx} className="leading-relaxed">
                          {log.includes('[OK]') ? (
                            <span>{log.replace('[OK]', '')} <span className="text-emerald-400 font-bold">[✓ CONFIRMED]</span></span>
                          ) : log.includes('passed') ? (
                            <span className="text-emerald-400 font-bold">{log}</span>
                          ) : (
                            <span>{log}</span>
                          )}
                        </div>
                      ))
                    ) : (
                      <div className="text-neutral-600 h-full flex flex-col items-center justify-center text-center p-4">
                        <FileCheck className="w-8 h-8 opacity-20 mb-2" />
                        <span>Interactive test console empty. Click "Start Dry Run Pre-Check" to fire live compliance checking pipelines.</span>
                      </div>
                    )}
                    {dryRunning && (
                      <div className="flex items-center gap-1.5 text-blue-400 animate-pulse">
                        <Loader2 className="w-3 h-3 animate-spin" /> Analyzing storage blocks...
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* STEP 4: ACTIVE PROGRESS LOOPS */}
          {currentStep === 4 && (
            <motion.div 
              key="step4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-6 flex flex-col justify-center py-6"
            >
              <div className="text-center space-y-2">
                <Loader2 className="w-10 h-10 text-blue-500 animate-spin mx-auto" />
                <h3 className="text-sm font-semibold text-white">Installing your Sandbox Environment</h3>
                <p className="text-xs text-neutral-400 font-mono">{installStatus}</p>
              </div>

              <div className="space-y-2 max-w-xl mx-auto w-full">
                <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden border border-white/5">
                  <div 
                    className="h-full bg-blue-600 rounded-full transition-all duration-300 shadow-[0_0_12px_rgba(37,99,235,0.5)]"
                    style={{ width: `${installProgress}%` }}
                  ></div>
                </div>
                <div className="flex justify-between text-[11px] text-neutral-500 font-mono">
                  <span>Bytes Extracted: {installProgress}% ready</span>
                  <span>{totalSizeGb.toFixed(2)} GB total</span>
                </div>
              </div>

              {/* Install Logs Viewer */}
              <div className="rounded-xl bg-black/60 border border-white/5 max-w-xl mx-auto w-full p-4.5 font-mono text-[10px] text-neutral-400 h-[100px] overflow-y-auto space-y-0.5">
                {installLogs.map((log, idx) => (
                  <div key={idx} className={log.includes('[Hadi') ? 'text-blue-400' : 'text-neutral-400'}>{log}</div>
                ))}
              </div>
            </motion.div>
          )}

          {/* STEP 5: SUCCESS / COMPLETED */}
          {currentStep === 5 && (
            <motion.div 
              key="step5"
              initial={{ scale: 0.98, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="flex flex-col items-center justify-center p-6 text-center space-y-5"
            >
              <div className="p-4 rounded-xl bg-emerald-500/10 text-emerald-400 ring-4 ring-emerald-500/5">
                <CheckCircle2 className="w-12 h-12" />
              </div>

              <div className="space-y-1.5">
                <h3 className="text-xl font-display font-bold text-white">Environment Fully Commissioned!</h3>
                <p className="text-xs text-neutral-400 max-w-md mx-auto leading-relaxed">
                  Your isolated workspace has been registered and verified successfully in <span className="font-mono text-neutral-300">{folderPath}</span>. Standard paths and environmental pointers were mapped cleanly.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-3">
                <button 
                  onClick={onCancel}
                  className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold rounded-xl flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  id="wizard-success-dash-btn"
                >
                  <CheckCircle2 className="w-4 h-4" /> Go to Workspace Dashboard
                </button>
                <button 
                  onClick={onCancel}
                  className="px-5 py-2.5 bg-white/5 hover:bg-white/10 text-neutral-205 border border-white/5 text-xs font-semibold rounded-xl flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 text-emerald-400" /> Launch Shell Sandbox
                </button>
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </div>

      {/* FOOTER NAV CONTROLS BUTTONS */}
      {currentStep < 4 && (
        <div className="flex justify-between items-center pt-5 border-t border-white/5 mt-auto">
          <div>
            <span className="text-xs text-neutral-550">Step {currentStep} of 3 configurations</span>
          </div>

          <div className="flex items-center gap-2">
            {currentStep > 1 && (
              <button 
                onClick={() => setCurrentStep(prev => prev - 1)}
                className="px-4 py-2 bg-white/5 hover:bg-white/10 text-neutral-200 rounded-xl text-xs font-semibold border border-white/5 flex items-center gap-1.5 transition-all cursor-pointer"
                id="wizard-prev-btn"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Previous
              </button>
            )}

            {currentStep < 3 ? (
              <button 
                onClick={() => setCurrentStep(prev => prev + 1)}
                className="px-4.5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all shadow-md cursor-pointer glow-btn-active"
                id="wizard-next-btn"
              >
                Continue <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button 
                onClick={startInstallation}
                className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all shadow-md cursor-pointer glow-btn-active"
                id="wizard-install-btn"
              >
                Finalize & Deploy <CheckCircle2 className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

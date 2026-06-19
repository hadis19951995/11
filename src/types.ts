/**
 * Types and interfaces for the Hadi Workspace Manager UI Conceptual Prototype.
 */

export interface ComponentItem {
  id: string;
  name: string;
  category: string;
  description: string;
  sizeGb: number;
  recommended: boolean;
}

export interface Workspace {
  id: string;
  name: string;
  path: string;
  status: 'Installed' | 'Ready' | 'Update Available';
  version: string;
  lastLaunched: string;
  components: string[];
  sizeGb: number;
}

export type WizardStep = 'folder' | 'components' | 'confirm' | 'install' | 'success';

export interface InstallConfig {
  name: string;
  folderPath: string;
  selectedComponentIds: string[];
}

export interface ReleaseLog {
  version: string;
  date: string;
  changes: string[];
}

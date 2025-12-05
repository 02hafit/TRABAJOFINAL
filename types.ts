
export interface Lesson {
  id: string;
  title: string;
  content: string; // Markdown-like or HTML structure
  simulatorId?: string;
  xpReward: number;
}

export interface Module {
  id: string;
  title: string;
  description: string;
  lessons: Lesson[];
}

export interface UserProgress {
  xp: number;
  level: number;
  completedLessons: string[]; // IDs
  achievements: string[];
}

// Simulator Specific Types
export interface BiosOption {
  label: string;
  value: string | boolean;
  options?: string[];
  description: string;
  risk: 'low' | 'medium' | 'high';
  type: 'select' | 'toggle' | 'action' | 'submenu';
  submenu?: BiosMenu;
}

export interface BiosMenu {
  title: string;
  items: BiosOption[];
}

export interface Partition {
  id: string;
  label: string;
  sizeGB: number;
  type: 'NTFS' | 'FAT32' | 'exFAT' | 'Unallocated' | 'System Reserved';
  isSystem?: boolean;
}

// HELP DESK DIALOGUE TYPES
export interface DialogueOption {
  id: string;
  text: string; // What the technician says
  nextId: string | 'SOLVED' | 'FAILED'; // Pointer to next node
}

export interface DialogueNode {
  id: string;
  speaker: 'Client' | 'System';
  text: string; // What the client says
  options: DialogueOption[]; // Technician choices
}

export interface Ticket {
  id: string;
  subject: string;
  description: string;
  category: 'Hardware' | 'Software' | 'Network' | 'Virtualization';
  priority: 'Low' | 'Medium' | 'High' | 'Critical';
  status: 'Open' | 'Resolved' | 'Escalated';
  minLevel: number; // Difficulty Requirement
  dialogueTree: Record<string, DialogueNode>; // Map of IDs to Nodes
  startNodeId: string;
}

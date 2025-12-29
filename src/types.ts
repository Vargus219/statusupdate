// Core Game Types for Status Update

export type Archetype =
  | 'upstander'      // Defends others and enforces boundaries
  | 'accountable'    // Takes responsibility for mistakes
  | 'colluder'       // Goes along with harmful behavior to fit in
  | 'violator'       // Actively crosses boundaries
  | 'bystander';     // Stays silent during conflict

export interface Stats {
  socialBattery: number;   // Internal stress (0-100, lower is more stressed)
  reputation: number;      // Social standing (0-100)
  relationships: {         // Per-character affinity
    [characterName: string]: number;
  };
}

export const INITIAL_STATS: Stats = {
  socialBattery: 70,
  reputation: 50,
  relationships: {
    'Liam': 50,
    'Maya': 50,
    'Alex': 50,
    'Jordan': 50,
  }
};

// Impact of a choice on stats
export interface Impact {
  socialBattery?: number;
  reputation?: number;
  relationships?: {
    [characterName: string]: number;
  };
}

// Inner thought shown when hovering/clicking a choice
export interface InnerThought {
  text: string;           // The internal monologue
  archetype?: Archetype;  // Optional archetype classification
}

// Choice option presented to the player
export interface Choice {
  text: string;              // The choice text displayed to player
  next: string;              // ID of next node
  impact?: Impact;           // How this choice affects stats
  innerThought?: InnerThought; // Optional inner monologue
  archetype?: Archetype;     // Archetype this choice represents
}

// Base node interface
export interface BaseNode {
  id: string;
  type: 'message' | 'system' | 'choice' | 'end' | 'image';
}

// NPC or Player message
export interface MessageNode extends BaseNode {
  type: 'message';
  sender: string;           // Character name or 'You'
  text: string;             // Message content
  next: string;             // ID of next node
  delay?: number;           // Optional delay before showing (ms)
  isPlayer?: boolean;       // True if this is player's message
}

// System notification (gray italic text)
export interface SystemNode extends BaseNode {
  type: 'system';
  text: string;             // System message (e.g., "Maya left the group")
  next: string;             // ID of next node
  delay?: number;           // Optional delay before showing (ms)
}

// Image/Screenshot node
export interface ImageNode extends BaseNode {
  type: 'image';
  url: string;              // Image URL (Google Drive links via formatImageUrl)
  caption?: string;         // Optional caption
  sender?: string;          // Who sent the image
  next: string;             // ID of next node
  delay?: number;           // Optional delay before showing (ms)
}

// Player choice point (pauses the flow)
export interface ChoiceNode extends BaseNode {
  type: 'choice';
  prompt?: string;          // Optional prompt text
  choices: Choice[];        // Array of choice options
}

// End of episode (triggers Impact Report)
export interface EndNode extends BaseNode {
  type: 'end';
  finalArchetype?: Archetype; // Overall archetype classification
}

// Union type for all nodes
export type StoryNode = MessageNode | SystemNode | ImageNode | ChoiceNode | EndNode;

// Coach tip configuration
export interface CoachTip {
  title: string;
  content: string;
  icon?: string;            // Optional icon name from Lucide
}

// Report configuration for each episode
export interface ReportConfig {
  title: string;
  archetypeDescriptions: {
    [key in Archetype]?: {
      title: string;
      description: string;
      consequences: string[];
    };
  };
  metrics: {
    socialBattery: {
      label: string;
      lowDescription: string;   // Description when < 30
      medDescription: string;   // Description when 30-70
      highDescription: string;  // Description when > 70
    };
    reputation: {
      label: string;
      lowDescription: string;
      medDescription: string;
      highDescription: string;
    };
  };
  relationshipLabels: {
    [characterName: string]: string; // e.g., "Maya (Privacy Advocate)"
  };
  keyTakeaways: string[];
}

// Episode structure
export interface Episode {
  id: string;
  title: string;
  description: string;
  thumbnail?: string;
  locked?: boolean;
  nodes: { [nodeId: string]: StoryNode };
  startNodeId: string;
  reportConfig: ReportConfig;
  coachTips?: { [nodeId: string]: CoachTip }; // Optional coach tips at specific nodes
}

// View states for navigation
export type View = 'home' | 'episode_select' | 'game' | 'impact_report';

// Game state
export interface GameState {
  currentView: View;
  currentEpisode: Episode | null;
  currentNodeId: string | null;
  stats: Stats;
  archetypeCount: {
    [key in Archetype]: number;
  };
  choiceHistory: Array<{
    nodeId: string;
    choiceText: string;
    archetype?: Archetype;
  }>;
}

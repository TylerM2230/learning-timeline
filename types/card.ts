export type CardType = "video" | "reading" | "research" | "task";

export type CardStatus = "not_started" | "in_progress" | "completed";

export interface CardPosition {
  x: number;
  y: number;
}

export interface CardData {
  id: string;
  type: CardType;
  title: string;
  description?: string;
  emoji?: string;
  status: CardStatus;

  // Video-specific
  videoUrl?: string;
  duration?: number; // in seconds
  watchedDuration?: number; // in seconds

  // Reading-specific
  estimatedTime?: number; // in minutes
  chapter?: string;

  // Research-specific
  question?: string;
  notes?: string;

  // Task-specific
  dueDate?: Date;

  // Metadata
  createdAt: Date;
  updatedAt: Date;
  completedAt?: Date;
}

export interface CanvasCard {
  id: string;
  canvasId: string;
  cardData: CardData;
  position: CardPosition;
  width?: number;
  height?: number;
  zIndex?: number;
}

// React Flow node data type
export interface CardNodeData {
  card: CanvasCard;
  onUpdate?: (id: string, updates: Partial<CardData>) => void;
  onDelete?: (id: string) => void;
}

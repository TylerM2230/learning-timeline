export type EventType = "webinar" | "lesson" | "task";

export interface LearningEvent {
  id: string;
  type: EventType;
  title: string;
  description: string;
  date: Date;
  time?: string;
  linkedCardId?: string; // Optional link to canvas card
}

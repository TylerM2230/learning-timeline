import Dexie, { type EntityTable } from "dexie";
import type { Canvas, CanvasCard, Connection, LearningEvent } from "@/types";

// Define the database
const db = new Dexie("LearningTimelineDB") as Dexie & {
  canvases: EntityTable<Canvas, "id">;
  cards: EntityTable<CanvasCard, "id">;
  connections: EntityTable<Connection, "id">;
  events: EntityTable<LearningEvent, "id">;
};

// Schema
db.version(1).stores({
  canvases: "id, date, name",
  cards: "id, canvasId, [canvasId+id]",
  connections: "id, canvasId, sourceCardId, targetCardId",
  events: "id, date, type",
});

export { db };

// Helper functions
export async function getOrCreateTodayCanvas(): Promise<Canvas> {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const existingCanvas = await db.canvases
    .where("date")
    .equals(today)
    .first();

  if (existingCanvas) {
    return existingCanvas;
  }

  const newCanvas: Canvas = {
    id: crypto.randomUUID(),
    name: `Learning Session - ${today.toLocaleDateString()}`,
    date: today,
    viewport: { x: 0, y: 0, zoom: 1 },
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  await db.canvases.add(newCanvas);
  return newCanvas;
}

export async function getCanvasCards(canvasId: string): Promise<CanvasCard[]> {
  return db.cards.where("canvasId").equals(canvasId).toArray();
}

export async function getCanvasConnections(canvasId: string): Promise<Connection[]> {
  return db.connections.where("canvasId").equals(canvasId).toArray();
}

export async function saveCard(card: CanvasCard): Promise<void> {
  await db.cards.put(card);
}

export async function deleteCard(cardId: string): Promise<void> {
  await db.cards.delete(cardId);
  // Also delete any connections involving this card
  await db.connections
    .where("sourceCardId")
    .equals(cardId)
    .or("targetCardId")
    .equals(cardId)
    .delete();
}

export async function saveConnection(connection: Connection): Promise<void> {
  await db.connections.put(connection);
}

export async function deleteConnection(connectionId: string): Promise<void> {
  await db.connections.delete(connectionId);
}

export async function updateCanvasViewport(
  canvasId: string,
  viewport: { x: number; y: number; zoom: number }
): Promise<void> {
  await db.canvases.update(canvasId, {
    viewport,
    updatedAt: new Date(),
  });
}

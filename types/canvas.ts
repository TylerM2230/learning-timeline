export interface Viewport {
  x: number;
  y: number;
  zoom: number;
}

export interface Canvas {
  id: string;
  name: string;
  date: Date;
  viewport: Viewport;
  createdAt: Date;
  updatedAt: Date;
}

export interface CanvasState {
  currentCanvasId: string | null;
  canvases: Canvas[];
  viewport: Viewport;
}

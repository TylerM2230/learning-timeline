import { create } from "zustand";
import { v4 as uuidv4 } from "uuid";
import type { Node, Edge } from "@xyflow/react";
import type { CanvasCard, CardData, CardType, Connection, CardNodeData } from "@/types";

interface CanvasStore {
  // Canvas state
  currentCanvasId: string | null;
  nodes: Node<CardNodeData>[];
  edges: Edge[];

  // Viewport
  viewport: { x: number; y: number; zoom: number };

  // Actions
  setCurrentCanvasId: (id: string) => void;
  setNodes: (nodes: Node<CardNodeData>[]) => void;
  setEdges: (edges: Edge[]) => void;
  setViewport: (viewport: { x: number; y: number; zoom: number }) => void;

  // Card actions
  addCard: (type: CardType, position: { x: number; y: number }) => void;
  updateCard: (nodeId: string, updates: Partial<CardData>) => void;
  deleteCard: (nodeId: string) => void;

  // Connection actions
  addConnection: (connection: { source: string; target: string }) => void;
  deleteConnection: (edgeId: string) => void;

  // Node position updates
  updateNodePosition: (nodeId: string, position: { x: number; y: number }) => void;
}

const defaultCardData = (type: CardType): Partial<CardData> => {
  const base = {
    status: "not_started" as const,
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  switch (type) {
    case "video":
      return {
        ...base,
        title: "New Video",
        description: "Watch and learn",
        emoji: "🎬",
        duration: 0,
        watchedDuration: 0,
      };
    case "reading":
      return {
        ...base,
        title: "New Reading",
        description: "Chapter or article",
        emoji: "📖",
        estimatedTime: 15,
      };
    case "research":
      return {
        ...base,
        title: "New Question",
        description: "Explore your curiosity",
        emoji: "🔍",
        question: "",
        notes: "",
      };
    case "task":
      return {
        ...base,
        title: "New Task",
        description: "Action item",
        emoji: "✅",
      };
  }
};

export const useCanvasStore = create<CanvasStore>((set, get) => ({
  currentCanvasId: null,
  nodes: [],
  edges: [],
  viewport: { x: 0, y: 0, zoom: 1 },

  setCurrentCanvasId: (id) => set({ currentCanvasId: id }),

  setNodes: (nodes) => set({ nodes }),

  setEdges: (edges) => set({ edges }),

  setViewport: (viewport) => set({ viewport }),

  addCard: (type, position) => {
    const id = uuidv4();
    const canvasId = get().currentCanvasId;

    if (!canvasId) return;

    const cardData: CardData = {
      id,
      type,
      ...defaultCardData(type),
    } as CardData;

    const canvasCard: CanvasCard = {
      id,
      canvasId,
      cardData,
      position,
    };

    const newNode: Node<CardNodeData> = {
      id,
      type: `${type}Card`,
      position,
      data: { card: canvasCard },
    };

    set((state) => ({
      nodes: [...state.nodes, newNode],
    }));
  },

  updateCard: (nodeId, updates) => {
    set((state) => ({
      nodes: state.nodes.map((node) => {
        if (node.id === nodeId) {
          return {
            ...node,
            data: {
              ...node.data,
              card: {
                ...node.data.card,
                cardData: {
                  ...node.data.card.cardData,
                  ...updates,
                  updatedAt: new Date(),
                },
              },
            },
          };
        }
        return node;
      }),
    }));
  },

  deleteCard: (nodeId) => {
    set((state) => ({
      nodes: state.nodes.filter((node) => node.id !== nodeId),
      edges: state.edges.filter(
        (edge) => edge.source !== nodeId && edge.target !== nodeId
      ),
    }));
  },

  addConnection: ({ source, target }) => {
    const id = uuidv4();
    const newEdge: Edge = {
      id,
      source,
      target,
      type: "smoothstep",
      animated: false,
      style: { strokeWidth: 2 },
      markerEnd: {
        type: "arrowclosed" as any,
        color: "#94a3b8",
      },
    };

    set((state) => ({
      edges: [...state.edges, newEdge],
    }));
  },

  deleteConnection: (edgeId) => {
    set((state) => ({
      edges: state.edges.filter((edge) => edge.id !== edgeId),
    }));
  },

  updateNodePosition: (nodeId, position) => {
    set((state) => ({
      nodes: state.nodes.map((node) => {
        if (node.id === nodeId) {
          return {
            ...node,
            position,
            data: {
              ...node.data,
              card: {
                ...node.data.card,
                position,
              },
            },
          };
        }
        return node;
      }),
    }));
  },
}));

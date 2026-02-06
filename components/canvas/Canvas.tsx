"use client";

import { useCallback, useEffect, useMemo } from "react";
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  addEdge,
  type Connection,
  type Edge,
  type Node,
  type NodeTypes,
  MarkerType,
  Panel,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";

import { useCanvasStore } from "@/store/canvasStore";
import { VideoCard } from "@/components/cards/VideoCard";
import { ReadingCard } from "@/components/cards/ReadingCard";
import { ResearchCard } from "@/components/cards/ResearchCard";
import { TaskCard } from "@/components/cards/TaskCard";
import type { CardNodeData } from "@/types";

// Define node types outside component to prevent recreation
const nodeTypes: NodeTypes = {
  videoCard: VideoCard,
  readingCard: ReadingCard,
  researchCard: ResearchCard,
  taskCard: TaskCard,
};

const defaultEdgeOptions = {
  style: { strokeWidth: 2, stroke: "#94a3b8" },
  type: "smoothstep",
  markerEnd: {
    type: MarkerType.ArrowClosed,
    color: "#94a3b8",
  },
};

// Demo initial nodes
const initialNodes: Node<CardNodeData>[] = [
  {
    id: "1",
    type: "readingCard",
    position: { x: 100, y: 100 },
    data: {
      card: {
        id: "1",
        canvasId: "demo",
        position: { x: 100, y: 100 },
        cardData: {
          id: "1",
          type: "reading",
          title: "Medical Terminology",
          description: "Learn basic medical language for effective communication.",
          emoji: "📚",
          status: "completed",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      },
    },
  },
  {
    id: "2",
    type: "videoCard",
    position: { x: 100, y: 350 },
    data: {
      card: {
        id: "2",
        canvasId: "demo",
        position: { x: 100, y: 350 },
        cardData: {
          id: "2",
          type: "video",
          title: "Pharmacology Basics",
          description: "Learn basic medical language for effective communication.",
          emoji: "💊",
          status: "in_progress",
          duration: 1800,
          watchedDuration: 30,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      },
    },
  },
  {
    id: "3",
    type: "readingCard",
    position: { x: 100, y: 620 },
    data: {
      card: {
        id: "3",
        canvasId: "demo",
        position: { x: 100, y: 620 },
        cardData: {
          id: "3",
          type: "reading",
          title: "Disease Pathophysiology",
          description: "Study the cellular and molecular basis of common diseases.",
          emoji: "🔬",
          status: "not_started",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      },
    },
  },
  {
    id: "4",
    type: "readingCard",
    position: { x: 420, y: 200 },
    data: {
      card: {
        id: "4",
        canvasId: "demo",
        position: { x: 420, y: 200 },
        cardData: {
          id: "4",
          type: "reading",
          title: "Anatomy and Physiology",
          description: "Understand the structure and function of the human body.",
          emoji: "🫀",
          status: "completed",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      },
    },
  },
  {
    id: "5",
    type: "researchCard",
    position: { x: 420, y: 450 },
    data: {
      card: {
        id: "5",
        canvasId: "demo",
        position: { x: 420, y: 450 },
        cardData: {
          id: "5",
          type: "research",
          title: "Medical Ethics and Professionalism",
          description: "Understand ethical principles and professionalism in healthcare.",
          emoji: "⚖️",
          status: "not_started",
          question: "What are the key ethical principles?",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      },
    },
  },
];

const initialEdges: Edge[] = [
  {
    id: "e1-2",
    source: "1",
    target: "2",
    ...defaultEdgeOptions,
  },
  {
    id: "e2-3",
    source: "2",
    target: "3",
    ...defaultEdgeOptions,
  },
  {
    id: "e1-4",
    source: "1",
    target: "4",
    ...defaultEdgeOptions,
  },
];

export function Canvas() {
  const { setNodes, setEdges, addConnection, updateNodePosition } = useCanvasStore();

  const [nodes, setNodesState, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdgesState, onEdgesChange] = useEdgesState(initialEdges);

  // Sync with store
  useEffect(() => {
    setNodes(nodes);
  }, [nodes, setNodes]);

  useEffect(() => {
    setEdges(edges);
  }, [edges, setEdges]);

  const onConnect = useCallback(
    (params: Connection) => {
      setEdgesState((eds) =>
        addEdge(
          {
            ...params,
            ...defaultEdgeOptions,
          },
          eds
        )
      );
      if (params.source && params.target) {
        addConnection({ source: params.source, target: params.target });
      }
    },
    [setEdgesState, addConnection]
  );

  const onNodeDragStop = useCallback(
    (_: React.MouseEvent, node: Node) => {
      updateNodePosition(node.id, node.position);
    },
    [updateNodePosition]
  );

  return (
    <div className="w-full h-full">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onNodeDragStop={onNodeDragStop}
        nodeTypes={nodeTypes}
        defaultEdgeOptions={defaultEdgeOptions}
        fitView
        fitViewOptions={{ padding: 0.2 }}
        minZoom={0.1}
        maxZoom={2}
        snapToGrid
        snapGrid={[20, 20]}
        connectionLineStyle={{ strokeWidth: 2, stroke: "#6366f1" }}
        connectionLineType="smoothstep"
        proOptions={{ hideAttribution: true }}
      >
        <Background
          color="#cbd5e1"
          gap={20}
          size={1}
          style={{
            background: "linear-gradient(135deg, #e0f7fa 0%, #e8f5e9 100%)",
          }}
        />
        <Controls
          className="!bg-white/70 !backdrop-blur-xl !border !border-white/20 !shadow-glass !rounded-xl overflow-hidden"
          showInteractive={false}
        />
        <MiniMap
          className="!bg-white/70 !backdrop-blur-xl !border !border-white/20 !shadow-glass !rounded-xl"
          maskColor="rgba(0, 0, 0, 0.1)"
          nodeColor={(node) => {
            if (node.type === "videoCard") return "#1e293b";
            if (node.type === "researchCard") return "#fff9c4";
            return "#ffffff";
          }}
        />
      </ReactFlow>
    </div>
  );
}

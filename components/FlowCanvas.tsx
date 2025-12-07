"use client";

import React, { useCallback } from "react";
import {
  ReactFlow,
  addEdge,
  Background,
  Controls,
  MiniMap,
  MarkerType,
  applyNodeChanges,
  applyEdgeChanges,
  type Node,
  type Edge,
  type Connection,
  type NodeChange,
  type EdgeChange,
} from "reactflow";
import { useWorkflow } from "../context/WorkflowProvider";
import type { NodeType } from "../types";
import StartNode from "@/components/nodes/StartNode";
import TaskNode from "@/components/nodes/TaskNode";
import ApprovalNode from "@/components/nodes/ApprovalNode";
import AutomatedNode from "@/components/nodes/AutomatedNode";
import EndNode from "@/components/nodes/EndNode";

import "reactflow/dist/style.css";

// Register custom nodes if you have any
const nodeTypes = {
  start: StartNode,
  task: TaskNode,
  approval: ApprovalNode,
  automated: AutomatedNode,
  end: EndNode,
};

export default function FlowCanvas() {
  const { state, dispatch, createNode } = useWorkflow();
  const { nodes, edges } = state;

  // Node change handler
  const onNodesChange = useCallback(
    (changes: NodeChange[]) => {
      dispatch({
        type: "SET_NODES",
        nodes: applyNodeChanges(changes, nodes),
      });
    },
    [nodes, dispatch]
  );

  // Edge change handler
  const onEdgesChange = useCallback(
    (changes: EdgeChange[]) => {
      const updated = applyEdgeChanges(changes, edges).map((e) => ({
        ...e,
        markerEnd: {
          type: MarkerType.ArrowClosed,
          width: 20,
          height: 20,
          color: "#000",
        },
      }));

      dispatch({ type: "SET_EDGES", edges: updated });
    },
    [edges, dispatch]
  );

  // Connect edge handler
  const onConnect = useCallback(
    (connection: Connection) => {
      dispatch({
        type: "SET_EDGES",
        edges: addEdge(
          {
            ...connection,
            type: "smoothstep",
            markerEnd: {
              type: MarkerType.ArrowClosed,
              width: 20,
              height: 20,
              color: "#000",
            },
          },
          edges
        ),
      });
    },
    [edges, dispatch]
  );

  // Select node handler
  const onNodeClick = useCallback(
    (_event: any, node: Node) => {
      dispatch({ type: "SELECT_NODE", nodeId: node.id });
    },
    [dispatch]
  );

  // Drag & drop support for sidebar nodes
  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();

      const type = e.dataTransfer.getData("application/reactflow") as NodeType;
      if (!type) return;

      const bounds = (e.target as HTMLElement).getBoundingClientRect();
      const position = {
        x: e.clientX - bounds.left,
        y: e.clientY - bounds.top,
      };

      createNode(type, position);
    },
    [createNode]
  );

  const onDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  }, []);

  return (
    <div className="w-full h-[72vh]" onDrop={onDrop} onDragOver={onDragOver}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onNodeClick={onNodeClick}
        nodeTypes={nodeTypes}
        fitView
      >
        <MiniMap />
        <Controls />
        <Background gap={16} />
      </ReactFlow>
    </div>
  );
}

// context/WorkflowProvider.tsx
"use client";
import React, { createContext, useContext, useReducer, ReactNode } from "react";
import type { Node, Edge } from "reactflow";
import { v4 as uuidv4 } from "uuid";
import type { WorkflowNodeData, NodeType } from "../types";

type WorkflowState = {
  nodes: Node[];
  edges: Edge[];
  selectedNodeId: string | null;
};

type Action =
  | { type: "SET_NODES"; nodes: Node[] }
  | { type: "SET_EDGES"; edges: Edge[] }
  | { type: "ADD_NODE"; node: Node }
  | { type: "REMOVE_NODE"; nodeId: string }
  | { type: "SELECT_NODE"; nodeId: string | null }
  | { type: "UPDATE_NODE"; nodeId: string; data: any }
  | { type: "RESET" };

const initialState: WorkflowState = {
  nodes: [],
  edges: [],
  selectedNodeId: null,
};

const WorkflowContext = createContext<{
  state: WorkflowState;
  dispatch: React.Dispatch<Action>;
  createNode: (type: NodeType, position?: { x: number; y: number }) => Node;
} | null>(null);

function reducer(state: WorkflowState, action: Action): WorkflowState {
  switch (action.type) {
    case "SET_NODES":
      return { ...state, nodes: action.nodes };
    case "SET_EDGES":
      return { ...state, edges: action.edges };
    case "ADD_NODE":
      return { ...state, nodes: [...state.nodes, action.node] };
    case "REMOVE_NODE":
      return {
        ...state,
        nodes: state.nodes.filter((n) => n.id !== action.nodeId),
      };
    case "SELECT_NODE":
      return { ...state, selectedNodeId: action.nodeId };
    case "UPDATE_NODE":
      return {
        ...state,
        nodes: state.nodes.map((n) =>
          n.id === action.nodeId
            ? { ...n, data: { ...n.data, ...action.data } }
            : n
        ),
      };
    case "RESET":
      return initialState;
    default:
      return state;
  }
}

export const WorkflowProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  const createNode = (type: NodeType, position = { x: 0, y: 0 }) => {
    const id = uuidv4();
    const baseData: WorkflowNodeData = { title: `${type} node` };
    const node = {
      id,
      type,
      position,
      data: baseData,
    } as any;
    dispatch({ type: "ADD_NODE", node });
    return node;
  };

  return (
    <WorkflowContext.Provider value={{ state, dispatch, createNode }}>
      {children}
    </WorkflowContext.Provider>
  );
};

export const useWorkflow = () => {
  const ctx = useContext(WorkflowContext);
  if (!ctx) throw new Error("useWorkflow must be used inside WorkflowProvider");
  return ctx;
};

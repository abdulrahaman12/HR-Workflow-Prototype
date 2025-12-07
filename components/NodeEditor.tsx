// components/NodeEditor.tsx
"use client";
import React, { useEffect, useState } from "react";
import { useWorkflow } from "../context/WorkflowProvider";
import { fetchAutomations } from "../lib/api";
import type { AutomationAction } from "../types";

export default function NodeEditor() {
  const { state, dispatch } = useWorkflow();
  const selectedNode = state.nodes.find((n) => n.id === state.selectedNodeId);
  const [local, setLocal] = useState<any>(null);
  const [automations, setAutomations] = useState<AutomationAction[]>([]);

  useEffect(() => {
    if (!selectedNode) {
      setLocal(null);
      return;
    }
    setLocal({ ...selectedNode.data, title: selectedNode.data?.title ?? "" });
  }, [selectedNode]);

  useEffect(() => {
    fetch("/api/automations")
      .then((r) => r.json())
      .then(setAutomations)
      .catch(() => setAutomations([]));
  }, []);

  if (!selectedNode) {
    return (
      <div className="bg-white p-3 rounded shadow">
        <h3 className="font-medium">Node Editor</h3>
        <p className="text-sm text-gray-600 mt-2">Select a node to configure</p>
      </div>
    );
  }

  function updateField<K extends string>(key: K, value: any) {
    setLocal((s: any) => ({ ...s, [key]: value }));
  }

  function save() {
    dispatch({ type: "UPDATE_NODE", nodeId: selectedNode!.id, data: local });
  }

  function removeNode() {
    if (!selectedNode) return;
    dispatch({ type: "REMOVE_NODE", nodeId: selectedNode.id });
    dispatch({ type: "SELECT_NODE", nodeId: null });
  }

  const type = selectedNode.type;

  return (
    <div className="bg-white p-3 rounded shadow">
      <h3 className="font-medium">
        Edit: {type ? type.toString().toUpperCase() : "UNKNOWN"}
      </h3>

      <div className="mt-2 space-y-2">
        <label className="block text-sm">Title</label>
        <input
          className="w-full border rounded p-1"
          value={local?.title || ""}
          onChange={(e) => updateField("title", e.target.value)}
        />

        {type === "task" && (
          <>
            <label className="block text-sm">Description</label>
            <textarea
              className="w-full border rounded p-1"
              value={local?.description || ""}
              onChange={(e) => updateField("description", e.target.value)}
            />
            <label className="block text-sm">Assignee</label>
            <input
              className="w-full border rounded p-1"
              value={local?.assignee || ""}
              onChange={(e) => updateField("assignee", e.target.value)}
            />
            <label className="block text-sm">Due date</label>
            <input
              className="w-full border rounded p-1"
              value={local?.dueDate || ""}
              onChange={(e) => updateField("dueDate", e.target.value)}
            />
          </>
        )}

        {type === "approval" && (
          <>
            <label className="block text-sm">Approver Role</label>
            <input
              className="w-full border rounded p-1"
              value={local?.approverRole || ""}
              onChange={(e) => updateField("approverRole", e.target.value)}
            />
            <label className="block text-sm">Auto-approve threshold</label>
            <input
              type="number"
              className="w-full border rounded p-1"
              value={local?.autoApproveThreshold ?? 0}
              onChange={(e) =>
                updateField("autoApproveThreshold", Number(e.target.value))
              }
            />
          </>
        )}

        {type === "automated" && (
          <>
            <label className="block text-sm">Action</label>
            <select
              className="w-full border rounded p-1"
              value={local?.actionId || ""}
              onChange={(e) => updateField("actionId", e.target.value)}
            >
              <option value="">Select action</option>
              {automations.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.label}
                </option>
              ))}
            </select>

            {local?.actionId &&
              (() => {
                const action = automations.find((a) => a.id === local.actionId);
                if (!action) return null;
                return (
                  <>
                    {action.params.map((p) => (
                      <div key={p}>
                        <label className="block text-sm">{p}</label>
                        <input
                          className="w-full border rounded p-1"
                          value={local.params?.[p] || ""}
                          onChange={(e) =>
                            updateField("params", {
                              ...(local.params || {}),
                              [p]: e.target.value,
                            })
                          }
                        />
                      </div>
                    ))}
                  </>
                );
              })()}
          </>
        )}

        {type === "end" && (
          <>
            <label className="block text-sm">End message</label>
            <input
              className="w-full border rounded p-1"
              value={local?.endMessage || ""}
              onChange={(e) => updateField("endMessage", e.target.value)}
            />
            <label className="inline-flex items-center gap-2 mt-2">
              <input
                type="checkbox"
                checked={!!local?.summary}
                onChange={(e) => updateField("summary", e.target.checked)}
              />
              <span>Include summary flag</span>
            </label>
          </>
        )}

        <div className="flex gap-2 mt-3">
          <button
            className="px-3 py-1 bg-blue-600 text-white rounded"
            onClick={save}
          >
            Save
          </button>
          <button
            className="px-3 py-1 bg-red-600 text-white rounded"
            onClick={removeNode}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

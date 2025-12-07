import { Handle, Position } from "reactflow";

export default function AutomationNode({ data }: any) {
  return (
    <div className="px-4 py-3 bg-purple-100 border border-purple-400 rounded-lg shadow">
      <strong className="text-purple-800">{data.title || "Automation Step"}</strong>
      <p className="text-xs text-purple-700">
        Action: {data.action || "No Action Selected"}
      </p>

      <Handle type="target" position={Position.Top} />
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}

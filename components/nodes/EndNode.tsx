import { Handle, Position } from "reactflow";

export default function EndNode({ data }: any) {
  return (
    <div className="px-4 py-3 bg-red-100 border border-red-400 rounded-lg shadow">
      <strong className="text-red-800">{data.title || "End"}</strong>
      <p className="text-xs text-red-700">{data.message || "Workflow Complete"}</p>

      <Handle type="target" position={Position.Top} />
    </div>
  );
}

import { Handle, Position } from "reactflow";

export default function TaskNode({ data }: any) {
  return (
    <div className="px-4 py-2 bg-blue-100 border border-blue-400 rounded-lg shadow">
      <strong>{data.title}</strong>

      <Handle type="target" position={Position.Top} />
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}

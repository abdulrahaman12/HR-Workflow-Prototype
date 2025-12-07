import { Handle, Position } from "reactflow";

export default function StartNode({ data }: any) {
  return (
    <div className="px-4 py-2 bg-green-100 border border-green-400 rounded-lg shadow">
      <strong>{data.title}</strong>
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}

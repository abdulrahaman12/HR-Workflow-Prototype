import { Handle, Position } from "reactflow";

export default function ApprovalNode({ data }: any) {
  return (
    <div className="px-4 py-3 bg-yellow-100 border border-yellow-400 rounded-lg shadow">
      <strong className="text-yellow-800">{data.title || "Approval Step"}</strong>
      <p className="text-xs text-yellow-700">
        Approver: {data.approver || "Not Assigned"}
      </p>

      <Handle type="target" position={Position.Top} />
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}

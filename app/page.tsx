// app/page.tsx
"use client";
import React from "react";
import FlowCanvas from "../components/FlowCanvas";
import Sidebar from "../components/Sidebar";
import NodeEditor from "../components/NodeEditor";
import SandboxPanel from "../components/SandboxPanel";

export default function Page() {
  return (
    <div className="flex gap-4">
      <aside className="w-56">
        <Sidebar />
      </aside>
      <section className="flex-1 min-h-[70vh] border rounded">
        <FlowCanvas />
      </section>
      <aside className="w-80">
        <NodeEditor />
        <div className="mt-4">
          <SandboxPanel />
        </div>
      </aside>
    </div>
  );
}

# HR Workflow Designer — Next.js 14 + TypeScript (Context API)

## Quick start

1. `npm install`
2. `npm run dev`
3. Visit `http://localhost:3000`

## Architecture Breakdown

## 1.WorkflowProvider (Global State)

Central source of truth for:
Nodes
Edges
Selected node
Node creation
Node updates
Implements:
Reducer for predictable state updates
Extensible actions (SET_NODES, SET_EDGES, UPDATE_NODE, etc.)

## 2.FlowCanvas

Manages:
React Flow canvas rendering
Node dragging
Edge connections
Node selection
Node updates
This keeps React Flow logic separated from workflow logic.

## 3.Sidebar

Provides draggable node types
Integrates with HTML drag API
Passes node type to canvas during drop

## 4.Custom Nodes

Each node has:
Custom UI
Custom handles
Ability to edit title
Expandable interface for forms

## 5.Types & Node Definitions

Type-safe NodeType
Strong WorkflowNodeData definition

## How to Run the Project

1. Clone the repository
   git clone https://github.com/your-username/hr-workflow-designer.git
   cd hr-workflow-designer

2. Install dependencies
   npm install

3. Start the development server

If Next.js:
npm run dev

4. Open in browser
   http://localhost:3000

## Design Decisions

1. React Flow for Canvas

Production-ready graph visualization
Supports edges, custom nodes, handles
Extensible for validation, sandboxing, and simulation

2. Context + Reducer for Workflow State

Benefits:
Clear action-based updates
Predictable state
Easy scaling (adding validation, simulation, undo/redo later)

3. Node Types Are Fully Extensible

Each node is a separate React component → easy to add:
approval rules
dynamic forms
automation API fields

4. Separation of Concerns

Canvas does canvas work
Provider manages workflow state
Nodes folder handles UI rendering
Sidebar handles drag logic

## What’s Completed in This Prototype

✔ Drag & Drop Workflow Canvas
✔ Custom Node Components
✔ Edge Connection Logic
✔ Node Selection
✔ State Management Architecture
✔ Visual Workflow Editing
✔ Node Titles Displayed
✔ Arrow-based edge connectors
✔ Ready structure for Node Forms & Simulation Engine

## If Given More Time, I Would Add…

1. Full Node Configuration Panels

Start Node fields
Task configuration
Approval rules
Automation actions (with API integration)
End node summary settings

2. Mock API Integration

/automations
/simulate workflow execution

3. Workflow Validation

Start node must exist
No orphan nodes
No circular flows
End node must exist

4. Workflow Simulator Panel

Step-by-step execution display
Show how workflow behaves with mock data

5. Import/Export Workflow JSON

Save workflows
Load existing workflows

6. Undo / Redo

Using:
use-undo library
or custom history stack

7. Better UI/UX
   Node icons
   Templates
   Drag ghost preview
   Snap-to-grid

8. Auto Layout

Use:
Dagre
Elk.js

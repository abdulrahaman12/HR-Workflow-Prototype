// app/layout.tsx
import "./globals.css";
import { WorkflowProvider } from "../context/WorkflowProvider";

export const metadata = {
  title: "HR Workflow Designer",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <WorkflowProvider>
          <div className="min-h-screen bg-gray-50">
            <header className="bg-white shadow-sm p-4">
              <h1 className="text-xl font-semibold">
                HR Workflow Designer — Prototype
              </h1>
            </header>
            <main className="p-4">{children}</main>
          </div>
        </WorkflowProvider>
      </body>
    </html>
  );
}

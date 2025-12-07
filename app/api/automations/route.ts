// app/api/automations/route.ts
import { NextResponse } from 'next/server';

export async function GET() {
  const automations = [
    { id: "send_email", label: "Send Email", params: ["to", "subject", "body"] },
    { id: "generate_doc", label: "Generate Document", params: ["template", "recipient"] },
    { id: "notify_slack", label: "Notify Slack", params: ["channel", "message"] }
  ];
  return NextResponse.json(automations);
}

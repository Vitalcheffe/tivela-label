import { NextResponse } from "next/server";
import { getConnections } from "@/lib/connections";

export async function GET() {
  const connections = await getConnections();
  return NextResponse.json({
    label: "TIVELA LABEL",
    generated: new Date().toISOString(),
    connections: connections.map((c) => ({
      id: c.id,
      name: c.name,
      state: c.state,
      stateLabel: c.stateLabel,
      envVars: c.envVars,
    })),
  });
}

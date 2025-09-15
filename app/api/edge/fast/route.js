// app/api/edge/fast/route.js
export const runtime = "edge";

export async function GET() {
  return new Response(JSON.stringify({ now: Date.now(), msg: "edge route" }), {
    headers: { "content-type": "application/json" },
  });
}

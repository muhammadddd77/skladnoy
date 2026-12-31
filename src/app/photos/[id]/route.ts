import { readFile } from "fs/promises";

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  if (!/^[\w-]+$/.test(id)) return new Response(null, { status: 404 });

  try {
    const photo = await readFile("photos/" + id + ".webp");
    return new Response(new Uint8Array(photo), { headers: { "Content-Type": "image/webp", "Cache-Control": "public, max-age=31536000, immutable" } });
  } catch {
    return new Response(null, { status: 404 });
  }
}

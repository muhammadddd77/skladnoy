import type { ReactElement } from "react";
import { renderToBuffer } from "@react-pdf/renderer";
import type { DocumentProps } from "@react-pdf/renderer";

export async function downloadPdf(page: ReactElement<DocumentProps>, name: string) {
  const file = await renderToBuffer(page);

  return new Response(new Uint8Array(file), {
    headers: { "Content-Type": "application/pdf", "Content-Disposition": "attachment; filename*=UTF-8''" + encodeURIComponent(name + ".pdf") },
  });
}

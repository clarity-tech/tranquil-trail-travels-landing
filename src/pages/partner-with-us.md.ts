import type { APIRoute } from "astro";
import { partnerProgramme as p, partnerWhatsappUrl } from "../data/partners";
import { indexMarkdown, markdownResponse } from "../utils/markdown-view";

/**
 * Markdown twin of /partner-with-us/. A leaf page, so like the cancellation
 * policy it takes the plain `.md` suffix and stays out of INDEX_ROUTES.
 *
 * The form cannot be reproduced here, so each section lists what it asks for
 * and gives the direct WhatsApp link from that type's card.
 */
export const GET: APIRoute = () =>
  markdownResponse(
    indexMarkdown({
      heading: p.title,
      summary: p.intro,
      sections: p.types.map((type) => ({
        heading: type.title,
        body: [
          type.description,
          `Please include: your name, ${type.fields
            .map((f) => f.label.toLowerCase() + (f.required ? "" : " (optional)"))
            .join(", ")}.`,
          `[Message us on WhatsApp](${partnerWhatsappUrl(type)})`,
        ].join("\n\n"),
      })),
      canonicalPath: p.path,
    })
  );

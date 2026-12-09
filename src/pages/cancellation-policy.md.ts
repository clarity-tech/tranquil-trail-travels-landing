import type { APIRoute } from "astro";
import { cancellationPolicy as p } from "../data/cancellation";
import { indexMarkdown, markdownResponse } from "../utils/markdown-view";

/**
 * Markdown twin of /cancellation-policy/. A leaf page, so it takes the plain
 * `.md` suffix — it is deliberately NOT in Layout.astro's INDEX_ROUTES, which
 * would advertise a `/cancellation-policy/index.md` that does not exist.
 *
 * Reads the same data module as the HTML page; the schedule below is the
 * table a person sees, row for row.
 */

const schedule = [
  `| ${p.columns.window} | ${p.columns.retained} | ${p.columns.refund} |`,
  "| --- | --- | --- |",
  ...p.tiers.map((t) => `| ${t.window} | ${t.retained} | ${t.refund} |`),
].join("\n");

export const GET: APIRoute = () =>
  markdownResponse(
    indexMarkdown({
      heading: p.title,
      summary: p.intro.join(" "),
      sections: [
        { heading: "Refund schedule", body: schedule },
        { heading: "Partner terms and refunds", body: p.partnerNote },
        { heading: "Peak periods and changes", body: p.changeNote },
        { heading: p.support.heading, body: p.support.body },
      ],
      canonicalPath: "/cancellation-policy/",
    })
  );

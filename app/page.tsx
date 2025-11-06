import { youtubeAutomationWorkflow, workflowJson } from "@/lib/workflow";
import { CopyButton } from "@/components/copy-button";
import { StepCard } from "@/components/step-card";

const steps = [
  {
    title: "Scheduled trigger",
    summary:
      "Run the automation every morning at 08:00 UTC so the team gets a fresh digest of uploads.",
    details: [
      "Cron expression `0 8 * * *` configured in the Cron node",
      "Adjust cadence directly in the node if you need intra-day runs",
      "Workflow runs in the UTC timezone to keep timestamps consistent"
    ]
  },
  {
    title: "Fetch recent uploads",
    summary:
      "Use the official YouTube Data API via n8n’s YouTube node to grab the newest videos for your channel.",
    details: [
      "Channel ID pulled from the `YOUTUBE_CHANNEL_ID` environment variable",
      "Automatically filters to the last 12 hours of content using an expression on `publishedAfter`",
      "Pulls up to 10 candidates per run (tweak `maxResults` if you need more)"
    ]
  },
  {
    title: "Normalize payload & persist",
    summary:
      "Convert the API response into clean fields, persist them to Google Sheets, and prep messages for Slack.",
    details: [
      "Function node builds friendly timestamps, URLs, and guards against missing thumbnails",
      "Google Sheets append keeps a durable audit log for compliance or analytics",
      "Slack digest groups every new upload into a single lightweight notification"
    ]
  },
  {
    title: "Notify stakeholders",
    summary:
      "Send a rich Slack digest that links straight to each new upload so stakeholders can react instantly.",
    details: [
      "Slack channel handled via the `SLACK_CHANNEL_ID` environment variable",
      "Digest message collapses multiple uploads into one update to reduce noise",
      "Extend the payload with attachments if you want richer formatting"
    ]
  }
];

const environmentVariables = [
  {
    key: "YOUTUBE_CHANNEL_ID",
    description: "The ID for the YouTube channel (find it in your channel settings)."
  },
  {
    key: "YOUTUBE_CREDENTIAL_ID",
    description:
      "Optional: reference to the YouTube OAuth credential stored in n8n. Leave blank to pick manually."
  },
  {
    key: "GSHEET_DOCUMENT_ID",
    description:
      "Target Google Sheet document ID used by the append node (the long ID in the sheet URL)."
  },
  {
    key: "GSHEET_SHEET_NAME",
    description: "Name of the sheet/tab that should receive new rows (defaults to “YouTube Uploads”)."
  },
  {
    key: "GOOGLE_OAUTH_CREDENTIAL_ID",
    description: "Optional credential reference for Google Sheets access."
  },
  {
    key: "SLACK_CHANNEL_ID",
    description: "Destination Slack channel ID (example: C0123456789)."
  },
  {
    key: "SLACK_CREDENTIAL_ID",
    description: "Optional credential reference for the Slack OAuth setup."
  }
];

export default function Page() {
  const previewNodes = youtubeAutomationWorkflow.nodes.map((node) => {
    const basic = node as {
      name?: string;
      type?: string;
      parameters?: Record<string, unknown>;
      notes?: string;
    };
    return {
      name: basic.name ?? "Unknown node",
      type: basic.type ?? "n/a",
      summary: basic.notes ?? "No inline documentation provided.",
      parameters: basic.parameters ?? {}
    };
  });

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-5xl flex-col gap-16 px-6 py-16">
      <section className="flex flex-col gap-6">
        <div className="inline-flex w-fit items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-xs uppercase tracking-wide text-accent">
          n8n blueprint
        </div>
        <h1 className="text-4xl font-bold text-white sm:text-5xl">
          YouTube → Google Sheets → Slack automation
        </h1>
        <p className="max-w-2xl text-lg text-slate-300">
          Production-ready n8n workflow that fetches the freshest uploads from your YouTube channel,
          records them in Google Sheets, and ships a single Slack digest to your team — all in JSON
          format ready to import today.
        </p>
        <div className="flex flex-wrap gap-3">
          <a
            href="/api/workflow"
            download="youtube-automation.json"
            className="rounded-md bg-accent px-5 py-2 text-sm font-semibold text-slate-900 transition hover:bg-sky-300 focus:outline-none focus:ring-2 focus:ring-sky-200"
          >
            Download workflow JSON
          </a>
          <CopyButton content={workflowJson} />
          <a
            href="#import-instructions"
            className="rounded-md border border-slate-700 px-5 py-2 text-sm font-semibold text-slate-200 transition hover:border-accent/60 hover:text-white focus:outline-none focus:ring-2 focus:ring-sky-200"
          >
            Import instructions
          </a>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-white">Workflow stages</h2>
        <p className="mt-2 max-w-2xl text-sm text-slate-400">
          Each card captures the core building blocks that make the automation resilient and easy to
          extend. Use the descriptions to adapt the flow for other CRMs, messaging platforms, or data
          stores.
        </p>
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {steps.map((step, index) => (
            <StepCard
              key={step.title}
              step={index + 1}
              title={step.title}
              summary={step.summary}
              details={step.details}
            />
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-white">Node overview</h2>
        <p className="mt-2 max-w-2xl text-sm text-slate-400">
          Here&rsquo;s a quick look at the exact nodes, their providers, and any notable parameters you
          may wish to tweak after importing the blueprint.
        </p>
        <div className="mt-6 overflow-hidden rounded-xl border border-slate-800 bg-slate-950/40">
          <table className="min-w-full text-left text-sm text-slate-300">
            <thead className="bg-slate-900/70 text-xs uppercase tracking-wide text-slate-400">
              <tr>
                <th className="px-4 py-3">Node</th>
                <th className="px-4 py-3">Type</th>
                <th className="px-4 py-3">Summary</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {previewNodes.map((node) => (
                <tr key={node.name} className="hover:bg-slate-900/60">
                  <td className="px-4 py-4 font-medium text-white">{node.name}</td>
                  <td className="px-4 py-4 font-mono text-xs text-slate-400">{node.type}</td>
                  <td className="px-4 py-4 text-sm text-slate-400">{node.summary}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="import-instructions" className="scroll-mt-24">
        <h2 className="text-2xl font-semibold text-white">Import into n8n</h2>
        <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm text-slate-300">
          <li>Download the JSON file or copy it to your clipboard.</li>
          <li>
            In n8n, open the <span className="font-mono text-xs">Workflows</span> view, click{" "}
            <span className="font-mono text-xs">Import from File</span>, and select the JSON.
          </li>
          <li>
            Provide OAuth credentials for YouTube, Google Sheets, and Slack when n8n prompts you — the
            placeholders are already wired up.
          </li>
          <li>
            Set the environment variables below in your n8n instance (or swap expressions for literal
            values if preferred).
          </li>
          <li>
            Run once manually to confirm everything succeeds, then toggle the workflow to
            <span className="mx-1 rounded bg-emerald-500/10 px-2 py-0.5 text-xs font-semibold text-emerald-300">
              active
            </span>
            .
          </li>
        </ol>
        <div className="mt-8 overflow-hidden rounded-xl border border-slate-800 bg-slate-950/40">
          <table className="min-w-full text-left text-sm text-slate-300">
            <thead className="bg-slate-900/70 text-xs uppercase tracking-wide text-slate-400">
              <tr>
                <th className="px-4 py-3">Environment variable</th>
                <th className="px-4 py-3">Purpose</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {environmentVariables.map((env) => (
                <tr key={env.key} className="hover:bg-slate-900/60">
                  <td className="px-4 py-4 font-mono text-xs text-slate-400">{env.key}</td>
                  <td className="px-4 py-4 text-sm text-slate-300">{env.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-white">Workflow JSON</h2>
        <p className="mt-2 max-w-2xl text-sm text-slate-400">
          Review the blueprint before importing. The JSON preview stays in sync with the downloadable
          file served from the API route.
        </p>
        <div className="mt-4 rounded-xl border border-slate-800 bg-slate-950/60">
          <pre className="max-h-[500px] overflow-auto p-6 text-xs leading-relaxed text-slate-200">
            {workflowJson}
          </pre>
        </div>
      </section>
    </main>
  );
}

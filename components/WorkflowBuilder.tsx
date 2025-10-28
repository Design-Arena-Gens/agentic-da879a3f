"use client";

import { useMemo, useState, type ChangeEvent, type FormEvent } from "react";
import { buildWorkflow, type WorkflowArtifacts, type WorkflowInput } from "@/lib/workflow";

const defaultInput: WorkflowInput = {
  topic: "AI productivity hacks",
  niche: "solopreneur marketing",
  tone: "friendly and authoritative",
  callToAction: "Join our newsletter for weekly automation tips",
  hashtags: "#Productivity #Automation #AI",
  postCadence: "daily",
  customCadenceExplanation: "",
  imagePreference: "sometimes",
  imageVibe: "futuristic holographic illustration",
  engagementMode: "mixed",
  engagementSearchQuery: "(solopreneur OR creator) (automation OR ai) -is:retweet lang:en",
  maxEngagementActions: 6,
  dmPitch: "We help brands automate audience engagement with AI copilots—could we show you a 10-minute demo?",
  targetBrands: ["@Zapier", "@NotionHQ", "@Linear"],
  language: "English",
};

const cadenceOptions: Array<{ value: WorkflowInput["postCadence"]; label: string }> = [
  { value: "hourly", label: "Hourly" },
  { value: "daily", label: "Daily" },
  { value: "weekly", label: "Weekly" },
  { value: "custom", label: "Custom" },
];

const imagePreferences: Array<{ value: WorkflowInput["imagePreference"]; label: string; helper: string }> = [
  { value: "never", label: "Text-only", helper: "Skip image generation and post faster." },
  { value: "sometimes", label: "Occasionally", helper: "40-50% chance based on run-time roll." },
  { value: "always", label: "Always", helper: "Generate an AI visual every run (slower, higher credit usage)." },
];

const engagementModes: Array<{ value: WorkflowInput["engagementMode"]; label: string; helper: string }> = [
  { value: "likes", label: "Likes", helper: "Light-touch engagement to stay visible." },
  { value: "replies", label: "Replies", helper: "AI crafts value-adding comments." },
  { value: "retweets", label: "Retweets", helper: "Amplify selected voices instantly." },
  { value: "mixed", label: "Mixed", helper: "Randomises between like, reply, and retweet." },
];

export function WorkflowBuilder() {
  const [formState, setFormState] = useState<WorkflowInput>(defaultInput);
  const [artifacts, setArtifacts] = useState<WorkflowArtifacts | null>(null);
  const [status, setStatus] = useState<string>("");

  const targetBrandsText = useMemo(
    () => formState.targetBrands.join(", "),
    [formState.targetBrands],
  );

  const handleChange = <K extends keyof WorkflowInput>(field: K) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const value = event.target.value;
      setFormState((prev) => ({
        ...prev,
        [field]: value as WorkflowInput[K],
      }));
    };

  const handleNumberChange = (field: keyof Pick<WorkflowInput, "maxEngagementActions">) =>
    (event: ChangeEvent<HTMLInputElement>) => {
      const value = Number(event.target.value || 0);
      const normalised = Math.min(20, Math.max(1, value));
      setFormState((prev) => ({
        ...prev,
        [field]: Number.isNaN(normalised)
          ? prev[field]
          : (normalised as WorkflowInput["maxEngagementActions"]),
      }));
    };

  const handleTargetBrands = (event: ChangeEvent<HTMLInputElement>) => {
    const { value } = event.target;
    const handles = value
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
    setFormState((prev) => ({
      ...prev,
      targetBrands: handles,
    }));
  };

  const handleCadence = (value: WorkflowInput["postCadence"]) => {
    setFormState((prev) => ({
      ...prev,
      postCadence: value,
    }));
  };

  const handleImagePreference = (value: WorkflowInput["imagePreference"]) => {
    setFormState((prev) => ({
      ...prev,
      imagePreference: value,
    }));
  };

  const handleEngagementMode = (value: WorkflowInput["engagementMode"]) => {
    setFormState((prev) => ({
      ...prev,
      engagementMode: value,
    }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    try {
      const payload: WorkflowInput = {
        ...formState,
        targetBrands: formState.targetBrands.map((handle) =>
          handle.startsWith("@") ? handle : `@${handle}`,
        ),
      };
      const result = buildWorkflow(payload);
      setArtifacts(result);
      setStatus("Workflow generated successfully. Scroll down to copy or download the JSON.");
    } catch (error) {
      console.error(error);
      setStatus("We couldn't generate the workflow. Double-check the inputs and try again.");
    }
  };

  const handleCopy = async () => {
    if (!artifacts) return;
    try {
      await navigator.clipboard.writeText(artifacts.workflowJson);
      setStatus("Workflow JSON copied to clipboard.");
    } catch (error) {
      console.error(error);
      setStatus("Clipboard copy failed. Try downloading the file instead.");
    }
  };

  const handleDownload = () => {
    if (!artifacts) return;
    const blob = new Blob([artifacts.workflowJson], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${artifacts.workflowObject.name ?? "n8n-twitter-workflow"}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 py-12 sm:px-6 lg:px-8">
      <header className="glass-panel gradient-border p-8">
        <div className="flex flex-col gap-4">
          <span className="w-fit rounded-full border border-white/20 bg-white/10 px-4 py-1 text-xs uppercase tracking-[0.2em] text-brand-light">
            n8n + Twitter Automation Kit
          </span>
          <h1 className="text-3xl font-semibold leading-tight text-white md:text-4xl">
            Design your AI-powered Twitter autopilot workflow
          </h1>
          <p className="max-w-3xl text-base text-white/70">
            Configure a production-ready n8n workflow that writes and posts AI tweets, optionally generates visuals,
            kick-starts engagement loops, and reaches out to your dream brand partners via DM.
          </p>
          {status && (
            <p className="text-sm font-medium text-brand-primary/80">{status}</p>
          )}
        </div>
      </header>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        <div className="glass-panel gradient-border lg:col-span-3">
          <div className="border-b border-white/10 px-6 py-5">
            <h2 className="text-xl font-semibold text-white">Creative direction</h2>
            <p className="mt-1 text-sm text-white/60">
              The AI writer uses these cues to craft on-brand copy every time.
            </p>
          </div>
          <div className="space-y-5 px-6 py-6">
            <div>
              <label className="block text-sm font-medium text-white">Topic / campaign</label>
              <input
                value={formState.topic}
                onChange={handleChange("topic")}
                className="mt-1 w-full rounded-lg border border-white/10 bg-black/40 px-3 py-2 text-sm text-white focus:border-brand-primary focus:outline-none"
                placeholder="AI productivity hacks"
                required
              />
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-medium text-white">Niche / audience</label>
                <input
                  value={formState.niche}
                  onChange={handleChange("niche")}
                  className="mt-1 w-full rounded-lg border border-white/10 bg-black/40 px-3 py-2 text-sm text-white focus:border-brand-primary focus:outline-none"
                  placeholder="Solo founders, creator economy"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-white">Tone</label>
                <input
                  value={formState.tone}
                  onChange={handleChange("tone")}
                  className="mt-1 w-full rounded-lg border border-white/10 bg-black/40 px-3 py-2 text-sm text-white focus:border-brand-primary focus:outline-none"
                  placeholder="Friendly and authoritative"
                  required
                />
              </div>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-medium text-white">Call to action</label>
                <input
                  value={formState.callToAction}
                  onChange={handleChange("callToAction")}
                  className="mt-1 w-full rounded-lg border border-white/10 bg-black/40 px-3 py-2 text-sm text-white focus:border-brand-primary focus:outline-none"
                  placeholder="Join our newsletter for weekly automation tips"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-white">Hashtags</label>
                <input
                  value={formState.hashtags}
                  onChange={handleChange("hashtags")}
                  className="mt-1 w-full rounded-lg border border-white/10 bg-black/40 px-3 py-2 text-sm text-white focus:border-brand-primary focus:outline-none"
                  placeholder="#AI #Automation"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-white">Language</label>
              <input
                value={formState.language}
                onChange={handleChange("language")}
                className="mt-1 w-full rounded-lg border border-white/10 bg-black/40 px-3 py-2 text-sm text-white focus:border-brand-primary focus:outline-none"
                placeholder="English"
                required
              />
            </div>
          </div>
        </div>

        <div className="glass-panel gradient-border lg:col-span-2">
          <div className="border-b border-white/10 px-6 py-5">
            <h2 className="text-xl font-semibold text-white">Cadence & visuals</h2>
            <p className="mt-1 text-sm text-white/60">
              Control when the workflow fires and how often the AI adds imagery.
            </p>
          </div>
          <div className="space-y-5 px-6 py-6">
            <fieldset>
              <legend className="text-sm font-medium text-white">Posting cadence</legend>
              <div className="mt-3 grid gap-2">
                {cadenceOptions.map((option) => (
                  <label
                    key={option.value}
                    className={`flex cursor-pointer items-center justify-between rounded-lg border px-3 py-2 text-sm ${formState.postCadence === option.value ? "border-brand-primary bg-brand-primary/20" : "border-white/10 bg-black/30"}`}
                  >
                    <span>{option.label}</span>
                    <input
                      type="radio"
                      name="cadence"
                      className="accent-brand-primary"
                      checked={formState.postCadence === option.value}
                      onChange={() => handleCadence(option.value)}
                    />
                  </label>
                ))}
              </div>
            </fieldset>

            {formState.postCadence === "custom" && (
              <div>
                <label className="block text-sm font-medium text-white">Describe custom cadence</label>
                <textarea
                  value={formState.customCadenceExplanation}
                  onChange={handleChange("customCadenceExplanation")}
                  className="mt-1 h-24 w-full rounded-lg border border-white/10 bg-black/40 px-3 py-2 text-sm text-white focus:border-brand-primary focus:outline-none"
                  placeholder="e.g. Run at 9am and 4pm on weekdays using a Cron node"
                  required
                />
              </div>
            )}

            <fieldset>
              <legend className="text-sm font-medium text-white">AI imagery</legend>
              <div className="mt-3 space-y-3">
                {imagePreferences.map((option) => (
                  <label
                    key={option.value}
                    className={`flex cursor-pointer flex-col gap-1 rounded-lg border px-3 py-3 text-sm ${formState.imagePreference === option.value ? "border-brand-primary bg-brand-primary/20" : "border-white/10 bg-black/30"}`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-medium text-white">{option.label}</span>
                      <input
                        type="radio"
                        name="imagePreference"
                        className="accent-brand-primary"
                        checked={formState.imagePreference === option.value}
                        onChange={() => handleImagePreference(option.value)}
                      />
                    </div>
                    <p className="text-xs text-white/60">{option.helper}</p>
                  </label>
                ))}
              </div>
            </fieldset>

            <div>
              <label className="block text-sm font-medium text-white">Visual direction keywords</label>
              <input
                value={formState.imageVibe}
                onChange={handleChange("imageVibe")}
                className="mt-1 w-full rounded-lg border border-white/10 bg-black/40 px-3 py-2 text-sm text-white focus:border-brand-primary focus:outline-none"
                placeholder="Futuristic holographic illustration"
              />
            </div>
          </div>
        </div>

        <div className="glass-panel gradient-border lg:col-span-3">
          <div className="border-b border-white/10 px-6 py-5">
            <h2 className="text-xl font-semibold text-white">Engagement automation</h2>
            <p className="mt-1 text-sm text-white/60">
              Define how the workflow interacts with other tweets after posting.
            </p>
          </div>
          <div className="space-y-5 px-6 py-6">
            <div>
              <label className="block text-sm font-medium text-white">Search query for targets</label>
              <input
                value={formState.engagementSearchQuery}
                onChange={handleChange("engagementSearchQuery")}
                className="mt-1 w-full rounded-lg border border-white/10 bg-black/40 px-3 py-2 text-sm text-white focus:border-brand-primary focus:outline-none"
                placeholder="(solopreneur OR creator) (automation OR ai) -is:retweet lang:en"
                required
              />
              <p className="mt-1 text-xs text-white/50">
                Use Twitter search operators. The workflow shares this string with the Twitter Search node.
              </p>
            </div>

            <fieldset>
              <legend className="text-sm font-medium text-white">Engagement mode</legend>
              <div className="mt-3 space-y-3">
                {engagementModes.map((option) => (
                  <label
                    key={option.value}
                    className={`flex cursor-pointer flex-col gap-1 rounded-lg border px-3 py-3 text-sm ${formState.engagementMode === option.value ? "border-brand-primary bg-brand-primary/20" : "border-white/10 bg-black/30"}`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-medium text-white">{option.label}</span>
                      <input
                        type="radio"
                        name="engagementMode"
                        className="accent-brand-primary"
                        checked={formState.engagementMode === option.value}
                        onChange={() => handleEngagementMode(option.value)}
                      />
                    </div>
                    <p className="text-xs text-white/60">{option.helper}</p>
                  </label>
                ))}
              </div>
            </fieldset>

            <div>
              <label className="block text-sm font-medium text-white">Max engagement actions per run</label>
              <input
                type="number"
                min={1}
                max={20}
                value={formState.maxEngagementActions}
                onChange={handleNumberChange("maxEngagementActions")}
                className="mt-1 w-full rounded-lg border border-white/10 bg-black/40 px-3 py-2 text-sm text-white focus:border-brand-primary focus:outline-none"
              />
              <p className="mt-1 text-xs text-white/50">
                Split in Batches node uses this to limit like / reply / retweet loops.
              </p>
            </div>
          </div>
        </div>

        <div className="glass-panel gradient-border lg:col-span-2">
          <div className="border-b border-white/10 px-6 py-5">
            <h2 className="text-xl font-semibold text-white">Outbound DMs</h2>
            <p className="mt-1 text-sm text-white/60">
              Queue personalised introductions to brands after each post.
            </p>
          </div>
          <div className="space-y-5 px-6 py-6">
            <div>
              <label className="block text-sm font-medium text-white">Target brand handles</label>
              <input
                value={targetBrandsText}
                onChange={handleTargetBrands}
                className="mt-1 w-full rounded-lg border border-white/10 bg-black/40 px-3 py-2 text-sm text-white focus:border-brand-primary focus:outline-none"
                placeholder="@Zapier, @NotionHQ, @Linear"
              />
              <p className="mt-1 text-xs text-white/50">
                Separate with commas. Handles are auto-prefixed with @ if missing.
              </p>
            </div>
            <div>
              <label className="block text-sm font-medium text-white">DM pitch</label>
              <textarea
                value={formState.dmPitch}
                onChange={handleChange("dmPitch")}
                className="mt-1 h-32 w-full rounded-lg border border-white/10 bg-black/40 px-3 py-2 text-sm text-white focus:border-brand-primary focus:outline-none"
                placeholder="Explain the value you provide in under 2 sentences"
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 flex justify-end">
          <button
            type="submit"
            className="inline-flex items-center justify-center rounded-full bg-brand-primary px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-primary/40 transition hover:scale-[1.01] hover:bg-brand-primary/90"
          >
            Generate n8n workflow
          </button>
        </div>
      </form>

      {artifacts && (
        <div className="glass-panel gradient-border grid gap-8 px-6 py-8">
          <div className="grid gap-6 lg:grid-cols-[2fr,3fr] lg:gap-10">
            <div className="space-y-5">
              <h2 className="text-2xl font-semibold text-white">Workflow overview</h2>
              <ul className="space-y-3 text-sm text-white/70">
                {artifacts.quickSummary.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1 h-2 w-2 rounded-full bg-brand-primary"></span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="rounded-xl border border-white/10 bg-black/30 p-4 text-xs text-white/70">
                <p className="font-semibold text-white">Tweet prompt</p>
                <p className="mt-2 whitespace-pre-line">{artifacts.tweetPrompt}</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-black/30 p-4 text-xs text-white/70">
                <p className="font-semibold text-white">DM prompt template</p>
                <p className="mt-2 whitespace-pre-line">{artifacts.dmPrompt}</p>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-white">Workflow JSON</h3>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="rounded-full border border-white/20 px-4 py-2 text-xs font-medium text-white/80 transition hover:border-brand-primary hover:text-white"
                  >
                    Copy JSON
                  </button>
                  <button
                    type="button"
                    onClick={handleDownload}
                    className="rounded-full bg-white/20 px-4 py-2 text-xs font-medium text-white transition hover:bg-brand-primary/80"
                  >
                    Download .json
                  </button>
                </div>
              </div>
              <div className="max-h-[32rem] overflow-auto rounded-xl border border-white/10 bg-black/60 p-4 text-xs text-brand-light/80">
                <pre>{artifacts.workflowJson}</pre>
              </div>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-white/10 bg-black/30 p-4 text-sm text-white/70">
              <p className="font-semibold text-white">Import into n8n</p>
              <ol className="mt-2 space-y-2 list-decimal list-inside">
                <li>Download or copy the JSON above.</li>
                <li>Open n8n → Workflows → Import from file or clipboard.</li>
                <li>Attach Twitter OAuth, OpenAI, and scheduling credentials.</li>
                <li>Adjust the Webhook path if you deploy behind a custom domain.</li>
              </ol>
            </div>
            <div className="rounded-xl border border-white/10 bg-black/30 p-4 text-sm text-white/70">
              <p className="font-semibold text-white">Next steps</p>
              <ul className="mt-2 space-y-2 list-disc list-inside">
                <li>Connect a form or frontend to the webhook endpoint to feed topics.</li>
                <li>Optionally add a Cron node to trigger recurring posts with saved payloads.</li>
                <li>Monitor AI outputs inside n8n’s executions for quality control.</li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

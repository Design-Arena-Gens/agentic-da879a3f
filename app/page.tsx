import { WorkflowBuilder } from "@/components/WorkflowBuilder";

const benefits = [
  {
    title: "AI-crafted copy",
    description: "OpenAI prompt engineering ensures context-aware tweets, replies, and DMs that stay on-brand.",
  },
  {
    title: "Visual variety",
    description: "Optional image generation adds cinematic visuals without the hassle of manual design work.",
  },
  {
    title: "Smart engagement",
    description: "Switchable engagement modes keep your account active with likes, replies, and retweets.",
  },
  {
    title: "Brand outreach",
    description: "Auto-personalised DMs connect you with businesses moments after each post goes live.",
  },
];

const steps = [
  {
    title: "Collect inputs",
    detail: "Submit the form to pass topic, tone, cadence, and brand outreach preferences into the webhook node.",
  },
  {
    title: "Let AI orchestrate",
    detail: "n8n branches through tweet creation, optional image synthesis, engagement loops, and DM drafting.",
  },
  {
    title: "Attach credentials",
    detail: "Connect Twitter OAuth2 and OpenAI credentials in n8n, plus a Cron node if you want recurring runs.",
  },
  {
    title: "Launch & iterate",
    detail: "Activate the workflow, monitor executions, and refine prompts or search queries as your brand evolves.",
  },
];

export default function Page() {
  return (
    <div className="space-y-16 pb-24">
      <section className="relative overflow-hidden border-b border-white/5">
        <div className="absolute inset-x-0 top-[-6rem] -z-10 h-[24rem] rounded-full bg-brand-primary/20 blur-3xl" />
        <div className="mx-auto flex max-w-4xl flex-col gap-6 px-4 py-16 text-center sm:px-6 lg:px-8">
          <span className="mx-auto w-fit rounded-full border border-white/20 bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-brand-light">
            Twitter Automation Blueprint
          </span>
          <h1 className="text-4xl font-semibold leading-tight text-white md:text-5xl">
            Orchestrate an AI-first n8n workflow for Twitter growth
          </h1>
          <p className="text-base text-white/70 md:text-lg">
            Feed the workflow a topic, niche, and tone; receive a ready-to-import automation that drafts tweets, decides when
            to attach AI visuals, interacts with relevant posts, and pitches your services via DM.
          </p>
          <div className="flex flex-wrap justify-center gap-3 text-xs">
            <span className="rounded-full border border-brand-primary/30 bg-brand-primary/10 px-4 py-2 text-brand-light">
              Webhook intake & scheduling
            </span>
            <span className="rounded-full border border-brand-primary/30 bg-brand-primary/10 px-4 py-2 text-brand-light">
              OpenAI text + image generation
            </span>
            <span className="rounded-full border border-brand-primary/30 bg-brand-primary/10 px-4 py-2 text-brand-light">
              Multi-mode engagement loops
            </span>
            <span className="rounded-full border border-brand-primary/30 bg-brand-primary/10 px-4 py-2 text-brand-light">
              Automated brand outreach
            </span>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl gap-4 px-4 pb-12 sm:grid-cols-2 sm:px-6 lg:px-8">
          {benefits.map((benefit) => (
            <div key={benefit.title} className="glass-panel gradient-border p-5 text-left text-sm text-white/70">
              <p className="text-base font-semibold text-white">{benefit.title}</p>
              <p className="mt-2 leading-relaxed">{benefit.description}</p>
            </div>
          ))}
        </div>
      </section>

      <WorkflowBuilder />

      <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="glass-panel gradient-border p-8">
          <h2 className="text-2xl font-semibold text-white">Operational playbook</h2>
          <p className="mt-2 text-sm text-white/70">
            Import the generated JSON into n8n and follow these checkpoints to go from form submission to automated growth.
          </p>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {steps.map((step, index) => (
              <div key={step.title} className="rounded-xl border border-white/10 bg-black/30 p-5 text-sm text-white/70">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-primary">
                  Step {index + 1}
                </span>
                <p className="mt-3 text-base font-semibold text-white">{step.title}</p>
                <p className="mt-2 leading-relaxed">{step.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

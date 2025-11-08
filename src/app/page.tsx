import Link from "next/link";
import { ReactNode } from "react";

type Feature = {
  title: string;
  description: string;
  icon: ReactNode;
};

const CheckIcon = () => (
  <svg viewBox="0 0 16 16" fill="none">
    <path
      d="M13.5 4.5 6.75 11.5 2.5 7.25"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const ArrowIcon = () => (
  <svg viewBox="0 0 20 20" fill="none">
    <path
      d="M4.5 10h10M10 4.5l5.5 5.5L10 15.5"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const SparkIcon = () => (
  <svg viewBox="0 0 20 20" fill="none">
    <path
      d="m10 2.5 1.6 3.9 3.9 1.6-3.9 1.6-1.6 3.9-1.6-3.9-3.9-1.6 3.9-1.6 1.6-3.9Z"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
  </svg>
);

const ShieldIcon = () => (
  <svg viewBox="0 0 24 24" fill="none">
    <path
      d="M12 21s7-3.5 7-9V6.35L12 3 5 6.35V12c0 5.5 7 9 7 9Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    <path d="m9.5 12 1.9 2 3.3-3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

const CircuitIcon = () => (
  <svg viewBox="0 0 24 24" fill="none">
    <path
      d="m7 9 2-2 3 3 4.5-4.5 1.5 1.5"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="7" cy="17" r="1.6" stroke="currentColor" strokeWidth="1.2" />
    <path d="M7 15.4v-3.4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
);

const SpeedIcon = () => (
  <svg viewBox="0 0 24 24" fill="none">
    <path
      d="M4.5 17.5A7.5 7.5 0 0 1 9 9.5l3-3"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <path
      d="M12.75 12.75 17 8.5m2.5-1L17 10"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <path
      d="M12 21c5 0 9-4 9-9s-4-9-9-9-9 4-9 9"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);

const features: Feature[] = [
  {
    title: "Agent orchestration",
    description:
      "Coordinate LLM agents, tools, and knowledge graphs with granular control and real-time observability baked in.",
    icon: <SparkIcon />
  },
  {
    title: "Secure infrastructure",
    description:
      "Enterprise-grade guardrails, policy enforcement, and audit trails keep your AI workflows compliant from day one.",
    icon: <ShieldIcon />
  },
  {
    title: "Velocity for builders",
    description:
      "Ship new AI-powered experiences in days—not quarters—with reusable pipelines, SDKs, and a battle-tested runtime.",
    icon: <SpeedIcon />
  }
];

const metrics = [
  { value: "78%", label: "Faster iteration speed" },
  { value: "4.8x", label: "ROI across automation pilots" },
  { value: "99.95%", label: "Uptime across global clusters" },
  { value: "65%", label: "Reduction in manual review costs" }
];

const timeline = [
  {
    title: "Discover & align",
    copy:
      "Map critical workflows, compliance requirements, and success criteria with our solution architects."
  },
  {
    title: "Prototype fast",
    copy:
      "Launch a production-ready pilot in under three weeks using reusable agent templates, embeddings, and toolkits."
  },
  {
    title: "Harden & deploy",
    copy:
      "Scale globally with confidence, backed by our managed runtime, dedicated reliability team, and proactive monitoring."
  }
];

const testimonials = [
  {
    quote:
      "Agentic compressed our AI roadmap from nine months to five weeks. Their platform gave us observability, governance, and velocity in one stack.",
    name: "Anika Rao",
    role: "VP Product, Horizon Systems"
  },
  {
    quote:
      "The only AI infrastructure partner that understood both our compliance posture and our need to experiment quickly.",
    name: "Zachary Flynn",
    role: "CTO, Silverline Capital"
  }
];

const pricing = [
  {
    title: "Startup",
    description: "Launch your first intelligent workflows with managed infrastructure and support.",
    price: "$499",
    cadence: "/month",
    features: [
      "Up to 150k agent executions",
      "5 managed knowledge bases",
      "SOC 2 Type II & GDPR compliance",
      "Slack-based success channel"
    ]
  },
  {
    title: "Growth",
    description: "Orchestrate complex agent ecosystems with enterprise guardrails and analytics.",
    price: "$1,900",
    cadence: "/month",
    highlighted: true,
    features: [
      "Unlimited orchestrations",
      "Bring-your-own LLM & vector stores",
      "Realtime observability dashboards",
      "Dedicated solutions engineer"
    ]
  },
  {
    title: "Enterprise",
    description: "Custom infrastructure with hybrid deployments, SLAs, and strategic partnership.",
    price: "Let's talk",
    cadence: "",
    features: [
      "Private cloud & on-prem support",
      "24/7 white-glove incident response",
      "Custom policy & red-teaming suite",
      "Quarterly innovation workshops"
    ]
  }
];

const navigation = [
  { href: "#features", label: "Platform" },
  { href: "#metrics", label: "Impact" },
  { href: "#pricing", label: "Plans" },
  { href: "#contact", label: "Contact" }
];

export default function LandingPage() {
  const year = new Date().getFullYear();

  return (
    <>
      <header className="nav">
        <Link href="#" className="logo" aria-label="Agentic">
          <span>⌘</span> AGENTIC
        </Link>
        <nav className="nav-links">
          {navigation.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
      </header>
      <main>
        <section className="container" id="hero">
          <div className="hero">
            <span className="tag">
              <SparkIcon />
              The agentic era is here
            </span>
            <h1>Production infrastructure for autonomous AI teams</h1>
            <p>
              Agentic is the AI infrastructure layer for ambitious companies. Build, deploy, and
              govern intelligent agents across your organization with a platform your compliance
              teams and product builders will both love.
            </p>
            <div className="hero-cta">
              <Link className="button-primary" href="#contact">
                Request early access
              </Link>
              <Link className="button-secondary" href="#features">
                Explore the platform
              </Link>
            </div>
          </div>
        </section>

        <section className="container">
          <div className="floating-card">
            <div className="floating-pill">
              <ArrowIcon />
              Trusted by product, engineering, and compliance teams alike
            </div>

            <div className="floating-grid">
              <strong>Agent Intelligence Layer</strong>
              <span>
                Unify LLMs, enterprise knowledge, and tool execution to deliver resilient AI
                automation that scales with your ambitions.
              </span>
            </div>
          </div>
        </section>

        <section id="features" className="container">
          <div className="section-header">
            <span className="tag">
              <CircuitIcon />
              Platform
            </span>
            <h2>Everything you need to launch resilient AI experiences</h2>
            <p>
              From sandbox experimentation to mission-critical launches, Agentic brings together the
              infrastructure, governance, and analytics needed to operationalize AI across your
              org.
            </p>
          </div>

          <div className="grid grid-3">
            {features.map((feature) => (
              <article key={feature.title} className="card">
                <div className="icon-ring">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="metrics" className="container">
          <div className="section-header">
            <span className="tag">
              <SparkIcon />
              Proof
            </span>
            <h2>Impact that compounds across every workflow</h2>
            <p>
              Ship faster without sacrificing control. Agentic abstracts the complexity of AI
              infrastructure so your teams can focus on delivering differentiated experiences.
            </p>
          </div>
          <div className="metrics">
            {metrics.map((metric) => (
              <div className="metric" key={metric.label}>
                <strong>{metric.value}</strong>
                <span>{metric.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="container">
          <div className="section-header">
            <span className="tag three-dots" aria-hidden />
            <h2>We build alongside your teams — not in a vacuum</h2>
            <p>
              Our solution architects and reliability engineers partner with you the entire way, from
              discovery workshops through post-launch operations.
            </p>
          </div>

          <div className="timeline">
            {timeline.map((item) => (
              <div key={item.title} className="timeline-item card">
                <h4>{item.title}</h4>
                <p>{item.copy}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="container">
          <div className="section-header">
            <span className="tag">
              <SparkIcon />
              Voices
            </span>
            <h2>Loved by teams who ship regulated, resilient AI products</h2>
            <p>
              Hear from leaders modernizing their AI stack with Agentic&apos;s end-to-end agent
              infrastructure.
            </p>
          </div>

          <div className="testimonials">
            {testimonials.map((item) => (
              <blockquote key={item.name} className="quote">
                <p>“{item.quote}”</p>
                <footer>
                  <strong>{item.name}</strong>
                  <span>{item.role}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </section>

        <section id="pricing" className="container">
          <div className="section-header">
            <span className="tag">
              <SparkIcon />
              Pricing
            </span>
            <h2>Flexible plans for teams scaling intelligent workflows</h2>
            <p>Start small, scale fast, and graduate to full enterprise readiness without rework.</p>
          </div>

          <div className="grid grid-3 pricing">
            {pricing.map((tier) => (
              <article
                key={tier.title}
                className={`pricing-tier${tier.highlighted ? " featured" : ""}`}
              >
                <div>
                  <h3>{tier.title}</h3>
                  <p>{tier.description}</p>
                </div>
                <div className="price">
                  {tier.price}
                  {tier.cadence && <span>{tier.cadence}</span>}
                </div>
                <ul className="feature-list">
                  {tier.features.map((item) => (
                    <li key={item}>
                      <CheckIcon />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link className="button-secondary" href="#contact">
                  Talk with our team
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="container">
          <div className="section-header">
            <span className="tag">
              <SparkIcon />
              Contact
            </span>
            <h2>Let’s design your agentic roadmap</h2>
            <p>
              Tell us about the workflows you want to automate, the policies you need to uphold, and
              the outcomes you expect. We’ll follow up within one business day.
            </p>
          </div>

          <div className="contact-card">
            <form>
              <div className="field">
                <label htmlFor="name">Name</label>
                <input id="name" name="name" placeholder="Alex Morgan" required />
              </div>
              <div className="field">
                <label htmlFor="email">Work email</label>
                <input id="email" name="email" type="email" placeholder="alex@company.com" required />
              </div>
              <div className="field">
                <label htmlFor="company">Company</label>
                <input id="company" name="company" placeholder="Company name" />
              </div>
              <div className="field">
                <label htmlFor="message">What does success look like?</label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="Share your current AI initiatives and priorities..."
                  required
                />
              </div>
              <button className="button-primary" type="submit">
                Book a strategy call
              </button>
            </form>
          </div>
        </section>

        <section className="container">
          <div className="cta-banner">
            <h3>Ship production-grade AI experiences with speed and certainty</h3>
            <p>
              Agentic helps product, engineering, and compliance teams align on a single AI
              infrastructure foundation. Move from idea to impact faster without compromising on
              trust or control.
            </p>
            <div className="hero-cta">
              <Link className="button-primary" href="#contact">
                Join the private beta
              </Link>
              <Link className="button-secondary" href="#">
                Download the platform brief
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer>© {year} Agentic Technologies. All rights reserved.</footer>
    </>
  );
}

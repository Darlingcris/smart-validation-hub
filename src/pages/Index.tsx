import { ThemeToggle } from "@/components/ThemeToggle";
import { AnimatedSection } from "@/components/AnimatedSection";
import { SectionLabel } from "@/components/SectionLabel";
import {
  Database,
  ArrowRight,
  Clock,
  CheckCircle,
  MessageSquare,
  AlertTriangle,
  Zap,
  BarChart3,
  FileSpreadsheet,
  Code2,
  Send,
} from "lucide-react";

import { ProjectGallery } from "@/components/ProjectGallery";
import opsToolCover from "@/assets/ops-tool-cover.png";

const techStack = ["ClickUp API", "BigQuery", "Google Sheets", "Google Apps Script", "Slack API", "Looker Studio"];

const flowSteps = [
  {
    icon: Database,
    title: "Extract from System A",
    desc: "Pull time-tracking data via System A API using Apps Script triggers",
  },
  {
    icon: BarChart3,
    title: "Query System B",
    desc: "Run SQL queries against the data warehouse to retrieve billing hours",
  },
  {
    icon: FileSpreadsheet,
    title: "Merge in Sheets",
    desc: "Combine both datasets in a structured Google Sheets workbook",
  },
  {
    icon: AlertTriangle,
    title: "Validate Data",
    desc: "Automatically flag discrepancies between System A and System B records",
  },
  {
    icon: Send,
    title: "Slack Alerts",
    desc: "Send automated notifications to the team channel with validation results",
  },
];

const results = [
  { value: "70%", label: "Reduction in manual analysis time", icon: Clock },
  { value: "99.2%", label: "Improved data accuracy rate", icon: CheckCircle },
  { value: "Auto", label: "Automated team communication", icon: MessageSquare },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <ThemeToggle />

      {/* Hero */}
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[var(--gradient-subtle)]" />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-primary/5 blur-3xl -translate-y-1/2 translate-x-1/3" />
        <div className="relative container max-w-4xl mx-auto px-6 pt-32 pb-20">
          <AnimatedSection>
            <div className="flex items-center gap-2 mb-6">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary font-mono text-xs font-medium">
                <Zap className="w-3 h-3" /> Case Study
              </span>
              <span className="text-muted-foreground font-mono text-xs">Data Engineering</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] mb-5">
              Data Validation &<br />
              <span className="text-primary">Automation Pipeline</span>
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl leading-relaxed">
              Automating data validation between systems and reducing manual work by{" "}
              <span className="text-foreground font-semibold">70%</span>
            </p>
          </AnimatedSection>
        </div>
      </header>

      <main className="container max-w-4xl mx-auto px-6 space-y-28 pb-32">
        {/* Summary */}
        <AnimatedSection>
          <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl">
            This project showcases a fully automated data validation pipeline built for a company that needed to
            reconcile worked hours between <strong className="text-foreground">System A</strong> (project management)
            and <strong className="text-foreground">System B</strong> (analytics). The solution replaced a
            time-consuming manual process with a reliable, scheduled automation that validates data integrity and alerts
            the team in real time.
          </p>
        </AnimatedSection>

        {/* Business Impact */}
        <AnimatedSection>
          <SectionLabel label="Business Impact" />
          <h2 className="text-2xl sm:text-3xl font-bold mb-6">Business Impact</h2>
          <div className="bg-card rounded-xl border border-border p-6 sm:p-8 shadow-card">
            <ul className="space-y-3">
              {[
                "Reduced manual analysis time by 70%",
                "Improved data consistency across systems",
                "Eliminated repetitive validation tasks",
                "Automated internal communication via Slack",
                "Increased operational efficiency",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-muted-foreground">
                  <CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </AnimatedSection>

        {/* Problem */}
        <AnimatedSection>
          <SectionLabel label="The Problem" />
          <h2 className="text-2xl sm:text-3xl font-bold mb-6">Manual validation was unsustainable</h2>
          <div className="bg-card rounded-xl border border-border p-6 sm:p-8 shadow-card">
            <div className="flex gap-4 items-start">
              <div className="shrink-0 w-10 h-10 rounded-lg bg-destructive/10 flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-destructive" />
              </div>
              <div className="space-y-3 text-muted-foreground leading-relaxed">
                <p>
                  The operations team tracked worked hours in <strong className="text-foreground">System A</strong>,
                  while billing and reporting relied on <strong className="text-foreground">System B</strong>. Every
                  week, an analyst had to manually cross-reference both sources to identify discrepancies.
                </p>
                <p>
                  This process took <strong className="text-foreground">20–25 hours per week</strong>, was error-prone,
                  and often delayed payroll and client reporting. There was no automated way to detect when hours didn't
                  match between systems.
                </p>
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* Solution */}
        <AnimatedSection>
          <SectionLabel label="The Solution" />
          <h2 className="text-2xl sm:text-3xl font-bold mb-6">Solution</h2>
          <div className="bg-card rounded-xl border border-border p-6 sm:p-8 shadow-card space-y-4">
            <p className="text-muted-foreground leading-relaxed">
              I designed and implemented an end-to-end automated data pipeline to eliminate manual validation processes
              and ensure data consistency across systems.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              The pipeline extracts time tracking data from System A via API, combines it with analytical data from
              System B, and processes everything within Google Sheets using custom logic built in Google Apps Script.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              A validation layer compares both datasets in real time, identifying discrepancies and highlighting
              inconsistencies automatically.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              To ensure fast resolution, the system triggers personalized Slack notifications to each user with missing
              or incorrect entries, improving communication and accountability across the team.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              The entire workflow is fully automated and scalable, including dynamic user handling for new entries
              without manual configuration.
            </p>
          </div>
        </AnimatedSection>

        {/* Data Flow */}
        <AnimatedSection>
          <SectionLabel label="Data Flow" />
          <h2 className="text-2xl sm:text-3xl font-bold mb-8">How the pipeline works</h2>
          <div className="space-y-4">
            {flowSteps.map((step, i) => (
              <AnimatedSection key={step.title} delay={i * 0.08}>
                <div className="group flex gap-4 items-start bg-card rounded-xl border border-border p-5 shadow-card hover:shadow-elevated hover:border-primary/20 transition-all duration-300">
                  <div className="shrink-0 flex flex-col items-center gap-2">
                    <span className="font-mono text-xs text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <step.icon className="w-5 h-5 text-primary" />
                    </div>
                    {i < flowSteps.length - 1 && (
                      <ArrowRight className="w-3.5 h-3.5 text-muted-foreground/40 rotate-90 mt-1" />
                    )}
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">{step.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        {/* Challenges & Technical Decisions */}
        <AnimatedSection>
          <SectionLabel label="Challenges" />
          <h2 className="text-2xl sm:text-3xl font-bold mb-6">Challenges & Technical Decisions</h2>
          <div className="bg-card rounded-xl border border-border p-6 sm:p-8 shadow-card">
            <ul className="space-y-3">
              {[
                "Designed logic to match user IDs across different systems (System A and Slack)",
                "Handled inconsistencies between API data and database records",
                "Built a scalable validation system adaptable to new users automatically",
                "Optimized data comparison to reduce processing time",
                "Structured automation to ensure reliability and avoid manual intervention",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-muted-foreground">
                  <Zap className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </AnimatedSection>

        <AnimatedSection>
          <SectionLabel label="Tech Stack" />
          <h2 className="text-2xl sm:text-3xl font-bold mb-6">Technologies used</h2>
          <div className="flex flex-wrap gap-3">
            {techStack.map((tech) => (
              <span
                key={tech}
                className="px-4 py-2 rounded-lg bg-secondary text-secondary-foreground font-mono text-sm font-medium border border-border hover:border-primary/30 hover:bg-primary/5 transition-all cursor-default"
              >
                {tech}
              </span>
            ))}
          </div>
        </AnimatedSection>

        {/* Results */}
        <AnimatedSection>
          <SectionLabel label="Results" />
          <h2 className="text-2xl sm:text-3xl font-bold mb-8">Operational Efficiency Gains</h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {results.map((r, i) => (
              <AnimatedSection key={r.label} delay={i * 0.1}>
                <div className="bg-card rounded-xl border border-border p-6 shadow-card text-center hover:shadow-elevated transition-all">
                  <div className="w-10 h-10 mx-auto mb-4 rounded-lg bg-primary/10 flex items-center justify-center">
                    <r.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div className="text-3xl font-bold text-primary mb-2">{r.value}</div>
                  <p className="text-sm text-muted-foreground">{r.label}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        {/* Gallery */}
        <ProjectGallery />

        {/* Final Result */}
        <AnimatedSection>
          <SectionLabel label="Final Result" />
          <h2 className="text-2xl sm:text-3xl font-bold mb-6">Final Result</h2>
          <div className="bg-card rounded-xl border border-border p-6 sm:p-8 shadow-card space-y-4">
            <p className="text-muted-foreground leading-relaxed">
              This project demonstrates the ability to design and implement scalable data solutions that improve
              operational efficiency, ensure data accuracy, and support better decision-making.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              By automating a previously manual process, the solution reduced workload, minimized errors, and improved
              team communication through real-time alerts.
            </p>
          </div>
        </AnimatedSection>

        {/* Other Projects */}
        <AnimatedSection>
          <SectionLabel label="Other Projects" />
          <h2 className="text-2xl sm:text-3xl font-bold mb-6">OPS Tool — built with AI</h2>
          <a
            href="https://github.com/Darlingcris/ferramenta-ops-estudo-de-caso/blob/main/README.en.md"
            target="_blank"
            rel="noopener noreferrer"
            className="group block bg-card rounded-xl border border-border overflow-hidden shadow-card hover:shadow-elevated transition-all duration-300"
          >
            <div className="overflow-hidden bg-muted">
              <img
                src={opsToolCover}
                alt="OPS Tool — operations system built with AI"
                loading="lazy"
                className="w-full h-auto group-hover:scale-[1.02] transition-transform duration-500"
              />
            </div>
            <div className="p-5 sm:p-6">
              <p className="text-muted-foreground leading-relaxed">
                An internal operations system in production, used by the whole company: team, contracts, hours and
                project schedules in one place, integrated with ClickUp, Slack, Gmail and Google Drive. Built with vibe
                coding using Claude Code, from prototype to production (React, Java/Spring Boot, PostgreSQL).
              </p>
              <span className="inline-flex items-center gap-2 mt-4 text-sm font-semibold text-primary">
                View case study on GitHub <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </a>
        </AnimatedSection>

        {/* Let's Connect */}
        <AnimatedSection>
          <SectionLabel label="Let's Connect" />
          <h2 className="text-2xl sm:text-3xl font-bold mb-6">Let's Connect</h2>
          <div className="bg-card rounded-xl border border-border p-6 sm:p-8 shadow-card">
            <div className="flex flex-col gap-4">
              <a
                href="https://github.com/Darlingcris/data-validation-pipeline"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors"
              >
                <Code2 className="w-5 h-5 shrink-0" />
                <span className="leading-relaxed hover:underline">View code on GitHub</span>
              </a>
              <a
                href="https://www.linkedin.com/in/darling-cristiane-56130221a/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors"
              >
                <span className="shrink-0">💼</span>
                <span className="leading-relaxed hover:underline">LinkedIn</span>
              </a>
              <a
                href="mailto:darlingcristianes@gmail.com"
                className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors"
              >
                <Send className="w-5 h-5 shrink-0" />
                <span className="leading-relaxed hover:underline">
                  Open to Junior Data Analyst roles — darlingcristianes@gmail.com
                </span>
              </a>
              <a
                href="https://docs.google.com/document/d/17QqZrBMWDxoaIKt3QiiU0IHxWewsk7h8RUvpcbWnw_E/edit?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors"
              >
                <FileSpreadsheet className="w-5 h-5 shrink-0" />
                <span className="leading-relaxed hover:underline">View resume (English)</span>
              </a>
              <a
                href="https://docs.google.com/document/d/1woC4oa9txYHwRTRDCdIdU74ptypXix4ReeBiTEftGV8/edit?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors"
              >
                <FileSpreadsheet className="w-5 h-5 shrink-0" />
                <span className="leading-relaxed hover:underline">Ver currículo (Português)</span>
              </a>
              <a
                href="https://docs.google.com/document/d/1zEX0jjnNwSrtlvIw1HLHi3cBfEpWC8ECTF2vFbE6UrQ/edit?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors"
              >
                <FileSpreadsheet className="w-5 h-5 shrink-0" />
                <span className="leading-relaxed hover:underline">Visualizza curriculum (Italiano)</span>
              </a>
              <a
                href="https://docs.google.com/document/d/13Nj8SQslm9_7KuvcW5uaf3l1oY-3MdLHhcRQbjveuyg/edit?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors"
              >
                <FileSpreadsheet className="w-5 h-5 shrink-0" />
                <span className="leading-relaxed hover:underline">Ver currículum (Español)</span>
              </a>
            </div>
          </div>
        </AnimatedSection>
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="container max-w-4xl mx-auto px-6 text-center text-sm text-muted-foreground">
          <p>Data Validation & Automation Pipeline</p>
          <p className="mt-1">Automating data validation between systems and reducing manual work by 70%</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;

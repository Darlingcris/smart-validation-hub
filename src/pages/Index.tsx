import { ThemeToggle } from "@/components/ThemeToggle";
import { AnimatedSection } from "@/components/AnimatedSection";
import { SectionLabel } from "@/components/SectionLabel";
import {
  Database, ArrowRight, Clock, CheckCircle, MessageSquare,
  AlertTriangle, Zap, BarChart3, FileSpreadsheet, Code2, Send
} from "lucide-react";

import gallerySpreadsheet from "@/assets/gallery-spreadsheet.png";
import galleryValidation from "@/assets/gallery-validation.png";
import galleryClickup from "@/assets/gallery-clickup.png";
import galleryDashboard from "@/assets/gallery-dashboard.png";
import galleryMenuClickup from "@/assets/gallery-menu-clickup.png";
import galleryMenuAdmin from "@/assets/gallery-menu-admin.png";
import galleryMenuSlack from "@/assets/gallery-menu-slack.png";
import galleryMenuMensagens from "@/assets/gallery-menu-mensagens.png";
import galleryMenuValidacao from "@/assets/gallery-menu-validacao.png";
import gallerySlackAlert from "@/assets/gallery-slack-alert.png";
import galleryProcessamento from "@/assets/gallery-processamento.png";
import galleryAtualizarDatas from "@/assets/gallery-atualizar-datas.png";

const techStack = [
  "SQL", "BigQuery", "Google Sheets", "Apps Script", "API Integration", "Slack",
];

const flowSteps = [
  { icon: Database, title: "Extract from ClickUp", desc: "Pull time-tracking data via ClickUp API using Apps Script triggers" },
  { icon: BarChart3, title: "Query BigQuery", desc: "Run SQL queries against the data warehouse to retrieve billing hours" },
  { icon: FileSpreadsheet, title: "Merge in Sheets", desc: "Combine both datasets in a structured Google Sheets workbook" },
  { icon: AlertTriangle, title: "Validate Data", desc: "Automatically flag discrepancies between ClickUp and BigQuery records" },
  { icon: Send, title: "Slack Alerts", desc: "Send automated notifications to the team channel with validation results" },
];

const results = [
  { value: "80%", label: "Reduction in manual analysis time", icon: Clock },
  { value: "99.2%", label: "Improved data accuracy rate", icon: CheckCircle },
  { value: "Auto", label: "Automated team communication", icon: MessageSquare },
];

const gallery = [
  { src: galleryMenuClickup, label: "ClickUp Hours Menu", desc: "Apps Script menu for managing ClickUp hours data" },
  { src: galleryMenuAdmin, label: "Admin ClickUp", desc: "User ID management in the admin panel" },
  { src: galleryMenuSlack, label: "Slack IDs", desc: "Slack user list update for notifications" },
  { src: galleryMenuMensagens, label: "Message Sending", desc: "Automated time-tracking reminder via Slack" },
  { src: galleryMenuValidacao, label: "Hours Validation", desc: "Analyze and validate hours by employee selection" },
  { src: galleryAtualizarDatas, label: "Bulk Date Update", desc: "Update all employees' hours for multiple selected dates at once" },
  { src: galleryProcessamento, label: "Processing Complete", desc: "Confirmation dialog showing processed dates and updated records" },
  { src: gallerySpreadsheet, label: "Hours Comparison", desc: "ClickUp vs DataStudio side-by-side with automated status validation" },
  { src: galleryValidation, label: "Validation Column", desc: "Multi-status validation: ✅ OK, ⚠️ Alert, 📝 Pending, 🔴 Review" },
  { src: galleryClickup, label: "ClickUp Hours", desc: "Daily worked hours visualization in ClickUp with color-coded bars" },
  { src: galleryDashboard, label: "Hours Dashboard", desc: "Panel with hours per date and accumulated totals per employee" },
  { src: gallerySlackAlert, label: "Slack Alert", desc: "Automated Slack bot notifying team about pending time entries" },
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
              <span className="text-foreground font-semibold">80%</span>
            </p>
          </AnimatedSection>
        </div>
      </header>

      <main className="container max-w-4xl mx-auto px-6 space-y-28 pb-32">
        {/* Summary */}
        <AnimatedSection>
          <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl">
            This project showcases a fully automated data validation pipeline built for a company
            that needed to reconcile worked hours between <strong className="text-foreground">ClickUp</strong> (project management)
            and <strong className="text-foreground">BigQuery / Looker Studio</strong> (analytics).
            The solution replaced a time-consuming manual process with a reliable, scheduled automation
            that validates data integrity and alerts the team in real time.
          </p>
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
                  The operations team tracked worked hours in <strong className="text-foreground">ClickUp</strong>,
                  while billing and reporting relied on <strong className="text-foreground">BigQuery</strong> and{" "}
                  <strong className="text-foreground">Looker Studio</strong>. Every week, an analyst had to
                  manually cross-reference both sources to identify discrepancies.
                </p>
                <p>
                  This process took <strong className="text-foreground">20–25 hours per week</strong>, was
                  error-prone, and often delayed payroll and client reporting. There was no automated
                  way to detect when hours didn't match between systems.
                </p>
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* Solution */}
        <AnimatedSection>
          <SectionLabel label="The Solution" />
          <h2 className="text-2xl sm:text-3xl font-bold mb-6">An end-to-end automated pipeline</h2>
          <div className="bg-card rounded-xl border border-border p-6 sm:p-8 shadow-card space-y-4">
            <p className="text-muted-foreground leading-relaxed">
              I designed and built an automated validation pipeline that runs on a scheduled trigger,
              pulling data from multiple sources, merging and validating it, and sending results
              directly to the team. The pipeline integrates:
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
              {["ClickUp API", "BigQuery", "Google Sheets", "Google Apps Script", "Slack Integration", "Looker Studio"].map((item) => (
                <div key={item} className="flex items-center gap-2 text-sm font-medium text-foreground">
                  <Code2 className="w-3.5 h-3.5 text-primary shrink-0" />
                  {item}
                </div>
              ))}
            </div>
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

        {/* Tech Stack */}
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
        <AnimatedSection>
          <SectionLabel label="Gallery" />
          <h2 className="text-2xl sm:text-3xl font-bold mb-8">Project screenshots</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {gallery.map((item, i) => (
              <AnimatedSection key={item.label} delay={i * 0.08}>
                <div className="group bg-card rounded-xl border border-border overflow-hidden shadow-card hover:shadow-elevated transition-all">
                  <div className="aspect-video overflow-hidden bg-muted flex items-center justify-center">
                    <img
                      src={item.src}
                      alt={item.label}
                      loading="lazy"
                      className="max-w-full max-h-full object-contain group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-sm mb-1">{item.label}</h3>
                    <p className="text-xs text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="container max-w-4xl mx-auto px-6 text-center text-sm text-muted-foreground">
          <p>Data Validation & Automation Pipeline</p>
          <p className="mt-1">Automating data validation between systems and reducing manual work by 80%</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;

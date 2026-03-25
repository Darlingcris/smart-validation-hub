import { AnimatedSection } from "@/components/AnimatedSection";
import { SectionLabel } from "@/components/SectionLabel";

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

interface GalleryItem {
  src: string;
  label: string;
  desc: string;
}

interface GalleryGroup {
  title: string;
  items: GalleryItem[];
}

const featured: GalleryItem = {
  src: gallerySpreadsheet,
  label: "Hours Comparison",
  desc: "ClickUp vs DataStudio side-by-side comparison with automated status validation — the core output of the pipeline.",
};

const groups: GalleryGroup[] = [
  {
    title: "Automation",
    items: [
      { src: galleryAtualizarDatas, label: "Bulk Date Update", desc: "Update all employees' hours for multiple selected dates at once" },
      { src: galleryProcessamento, label: "Processing Complete", desc: "Confirmation dialog showing processed dates and updated records" },
      { src: galleryMenuMensagens, label: "Message Sending", desc: "Automated time-tracking reminder sent via Slack integration" },
    ],
  },
  {
    title: "System Interface",
    items: [
      { src: galleryMenuClickup, label: "ClickUp Hours Menu", desc: "Apps Script custom menu for managing ClickUp hours data" },
      { src: galleryMenuAdmin, label: "Admin Panel", desc: "User ID management and configuration in the admin panel" },
      { src: galleryMenuSlack, label: "Slack IDs", desc: "Slack user list update for automated notifications" },
      { src: galleryMenuValidacao, label: "Hours Validation", desc: "Analyze and validate hours by employee selection" },
    ],
  },
  {
    title: "Data Validation",
    items: [
      { src: galleryValidation, label: "Validation Column", desc: "Multi-status validation: ✅ OK, ⚠️ Alert, 📝 Pending, 🔴 Review" },
      { src: galleryClickup, label: "ClickUp Hours", desc: "Daily worked hours visualization in ClickUp with color-coded bars" },
    ],
  },
  {
    title: "Outputs",
    items: [
      { src: galleryDashboard, label: "Hours Dashboard", desc: "Panel with hours per date and accumulated totals per employee" },
      { src: gallerySlackAlert, label: "Slack Alert", desc: "Automated Slack bot notifying team about pending time entries" },
    ],
  },
];

const GalleryCard = ({ item, className = "" }: { item: GalleryItem; className?: string }) => (
  <div className={`group bg-card rounded-xl border border-border overflow-hidden shadow-card hover:shadow-elevated transition-all duration-300 ${className}`}>
    <div className="overflow-hidden bg-muted flex items-center justify-center">
      <img
        src={item.src}
        alt={item.label}
        loading="lazy"
        className="w-full h-full object-contain group-hover:scale-[1.03] transition-transform duration-500"
      />
    </div>
    <div className="p-4">
      <h3 className="font-semibold text-sm mb-1">{item.label}</h3>
      <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
    </div>
  </div>
);

export const ProjectGallery = () => (
  <AnimatedSection>
    <SectionLabel label="Gallery" />
    <h2 className="text-2xl sm:text-3xl font-bold mb-8">Project Gallery</h2>

    {/* Featured Hero */}
    <AnimatedSection delay={0.05}>
      <div className="group bg-card rounded-xl border border-border overflow-hidden shadow-card hover:shadow-elevated transition-all duration-300 mb-12">
        <div className="aspect-video overflow-hidden bg-muted flex items-center justify-center">
          <img
            src={featured.src}
            alt={featured.label}
            className="w-full h-full object-contain group-hover:scale-[1.02] transition-transform duration-500"
          />
        </div>
        <div className="p-5 sm:p-6">
          <h3 className="font-semibold text-lg mb-1">{featured.label}</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">{featured.desc}</p>
        </div>
      </div>
    </AnimatedSection>

    {/* Grouped Sections */}
    <div className="space-y-12">
      {groups.map((group, gi) => (
        <AnimatedSection key={group.title} delay={gi * 0.08}>
          <h3 className="font-mono text-xs font-medium tracking-widest uppercase text-muted-foreground mb-5 border-b border-border pb-2">
            {group.title}
          </h3>
          <div className={`grid gap-5 ${group.items.length <= 2 ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3"}`}>
            {group.items.map((item, i) => (
              <AnimatedSection key={item.label} delay={i * 0.06}>
                <GalleryCard
                  item={item}
                  className={group.items.length === 4 && i === 0 ? "sm:col-span-2 lg:col-span-1" : ""}
                />
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>
      ))}
    </div>
  </AnimatedSection>
);

import { AnimatedSection } from "@/components/AnimatedSection";
import { SectionLabel } from "@/components/SectionLabel";

import galleryCover from "@/assets/gallery-cover.png";
import galleryHero from "@/assets/gallery-spreadsheet-new.png";
import galleryClickup from "@/assets/gallery-clickup.png";
import galleryDashboard from "@/assets/gallery-dashboard.png";
import galleryMenuSystemA from "@/assets/gallery-menu-system-a.png";
import galleryMenuSlack from "@/assets/gallery-menu-slack.png";
import galleryMenuMensagens from "@/assets/gallery-menu-mensagens.png";
import galleryMenuValidacao from "@/assets/gallery-menu-validacao.png";
import galleryProcessamento from "@/assets/gallery-processamento.png";
import galleryAtualizarDatas from "@/assets/gallery-atualizar-datas.png";
import galleryMenuBar from "@/assets/gallery-menu-bar.png";
import gallerySystemCDates from "@/assets/gallery-system-c-dates.png";
import gallerySystemCAlert from "@/assets/gallery-system-c-alert.png";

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
  src: galleryCover,
  label: "Smart Validation Hub",
  desc: "Data validation and automation pipeline that reconciles worked hours between ClickUp and BigQuery, cutting manual validation time by 70%.",
};

const groups: GalleryGroup[] = [
  {
    title: "System Interface",
    items: [
      {
        src: galleryMenuSystemA,
        label: "System A Menu",
        desc: "Apps Script custom menu for managing System A hours data",
      },
    ],
  },
  {
    title: "Automation",
    items: [
      {
        src: galleryAtualizarDatas,
        label: "Bulk Date Update",
        desc: "Update all employees' hours for multiple selected dates at once",
      },
      {
        src: galleryProcessamento,
        label: "Processing Complete",
        desc: "Confirmation dialog showing processed dates and updated records",
      },
    ],
  },
  {
    title: "Data Validation",
    items: [
      {
        src: galleryHero,
        label: "Hours Comparison",
        desc: "Automated validation between System A and System B with real-time discrepancy detection",
      },
      {
        src: galleryClickup,
        label: "System A Hours",
        desc: "Daily worked hours visualization in System A with color-coded bars",
      },
      {
        src: galleryDashboard,
        label: "Hours Dashboard",
        desc: "Panel with hours per date and accumulated totals per employee",
      },
    ],
  },
  {
    title: "Outputs",
    items: [
      {
        src: gallerySystemCDates,
        label: "Reminder Interface – Date Selection",
        desc: "Interface to select up to 3 dates for sending automated reminders",
      },
      {
        src: gallerySystemCAlert,
        label: "Reminder Sent – Automated Notification",
        desc: "Automated notification sent to users with pending appointments",
      },
    ],
  },
];

const GalleryCard = ({ item, className = "" }: { item: GalleryItem; className?: string }) => (
  <div
    className={`group bg-card rounded-xl border border-border overflow-hidden shadow-card hover:shadow-elevated transition-all duration-300 ${className}`}
  >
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

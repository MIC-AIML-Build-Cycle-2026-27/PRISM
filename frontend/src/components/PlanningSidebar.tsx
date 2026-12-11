import { Icon } from "@/components/Icon";
import { StatusDot } from "@/components/StatusDot";
import type { PlanItem, PlanStatus } from "@/lib/types";

const sections: { status: PlanStatus; label: string }[] = [
  { status: "planned", label: "Planned" },
  { status: "planning", label: "Planning" },
  { status: "unplanned", label: "Unplanned" }
];

export function PlanningSidebar({
  items,
  onOpenPlan
}: {
  items: PlanItem[];
  onOpenPlan: () => void;
}) {
  const counts = sections.reduce<Record<PlanStatus, number>>(
    (acc, section) => {
      acc[section.status] = items.filter(
        (item) => item.status === section.status
      ).length;
      return acc;
    },
    { planned: 0, planning: 0, unplanned: 0 }
  );

  return (
    <aside className="right-panel">
      <div className="panel-header">
        <div className="panel-title-row">
          <h2>Trip plan</h2>
          <span className="pill pill-blue">
            <Icon name="compass" size={13} />
            Live
          </span>
        </div>
        <p>Everyone’s shell plans, merged into one board.</p>
      </div>

      <div className="status-summary">
        {sections.map((section) => (
          <div className="status-stat" key={section.status}>
            <strong>{counts[section.status]}</strong>
            <span>{section.label}</span>
          </div>
        ))}
      </div>

      <div className="status-sections">
        {sections.map((section) => {
          const sectionItems = items.filter(
            (item) => item.status === section.status
          );
          return (
            <section className="status-section" key={section.status}>
              <h3>
                <StatusDot status={section.status} />
                {section.label}
              </h3>

              {sectionItems.length === 0 ? (
                <div className="empty-note">Nothing here yet.</div>
              ) : (
                sectionItems.map((item) => (
                  <button
                    className="plan-card"
                    key={item.id}
                    type="button"
                    onClick={onOpenPlan}
                  >
                    <span className="plan-card-top">
                      <strong>{item.title}</strong>
                      {item.price ? <span className="price">{item.price}</span> : null}
                    </span>
                    <span className="plan-card-meta">
                      {item.day} · {item.category} · {item.meta}
                    </span>
                  </button>
                ))
              )}
            </section>
          );
        })}
      </div>

      <div className="panel-footer">
        <button className="btn" type="button" onClick={onOpenPlan}>
          <Icon name="plan" size={16} />
          Open full plan
        </button>
      </div>
    </aside>
  );
}

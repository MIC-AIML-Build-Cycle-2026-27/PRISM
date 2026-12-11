"use client";

import { Icon } from "@/components/Icon";
import { StatusDot } from "@/components/StatusDot";
import type { Group, PlanItem, PlanNode } from "@/lib/types";

export function PlanModal({
  open,
  group,
  items,
  nodes,
  onClose
}: {
  open: boolean;
  group: Group;
  items: PlanItem[];
  nodes: PlanNode[];
  onClose: () => void;
}) {
  if (!open) return null;

  const days = Array.from(new Set(items.map((item) => item.day)));

  return (
    <div
      className="modal-overlay"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div className="modal-card" onClick={(event) => event.stopPropagation()}>
        <div className="modal-top">
          <div className="modal-heading">
            <div className="modal-icon">
              <Icon name="plan" size={21} />
            </div>
            <div>
              <h2>{group.name}</h2>
              <p>
                {group.city} · {group.dates} · {group.members} people · merged
                shell plan
              </p>
            </div>
          </div>
          <button
            className="icon-btn"
            type="button"
            onClick={onClose}
            aria-label="Close plan"
          >
            <Icon name="close" size={20} />
          </button>
        </div>

        <div className="modal-actions" style={{ marginTop: 0, marginBottom: 16 }}>
          <span className="pill pill-blue">
            <Icon name="users" size={13} />
            {group.members} people
          </span>
          <span className="pill">
            <Icon name="calendar" size={13} />
            {group.dates}
          </span>
          <span className="pill">
            <Icon name="map" size={13} />
            {group.city}
          </span>
        </div>

        <div className="day-grid">
          {days.map((day) => {
            const dayItems = items.filter((item) => item.day === day);
            return (
              <section className="day-column" key={day}>
                <h3>{day}</h3>
                {dayItems.length === 0 ? (
                  <div className="gap">No plan yet.</div>
                ) : (
                  dayItems.map((item) => (
                    <div className="node" key={item.id}>
                      <div className="node-top">
                        <strong>{item.title}</strong>
                        <StatusDot status={item.status} />
                      </div>
                      <span>{item.category}</span>
                      <small>{item.meta}</small>
                      {item.price ? <small>{item.price}</small> : null}
                    </div>
                  ))
                )}
                <div className="gap">Open gap · decide in chat</div>
              </section>
            );
          })}
        </div>

        {nodes.length > 0 ? (
          <div style={{ marginTop: 20 }}>
            <h3
              style={{
                fontSize: 11,
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                color: "var(--muted)",
                fontWeight: 500
              }}
            >
              Shell nodes from the group
            </h3>
            <div className="day-grid">
              {nodes.map((node) => (
                <div className="node" key={node.id}>
                  <div className="node-top">
                    <strong>{node.name}</strong>
                    <span>{node.time}</span>
                  </div>
                  <span>{node.category}</span>
                  {node.note ? <small>{node.note}</small> : null}
                </div>
              ))}
            </div>
          </div>
        ) : null}

        <div className="modal-actions modal-footer">
          <button className="btn btn-primary" type="button">
            <Icon name="plus" size={16} />
            Plan a gap
          </button>
          <button className="btn" type="button">
            <Icon name="wallet" size={16} />
            Money split
          </button>
          <button className="btn btn-ghost" type="button">
            <Icon name="receipt" size={16} />
            Export plan
          </button>
        </div>
      </div>
    </div>
  );
}

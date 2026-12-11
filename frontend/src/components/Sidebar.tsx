"use client";

import { useMemo, useState } from "react";
import { Icon } from "@/components/Icon";
import type { Group } from "@/lib/types";

function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

type SidebarProps = {
  groups: Group[];
  activeGroupId: string;
  onSelectGroup: (groupId: string) => void;
  onCreateGroup: () => void;
};

export function Sidebar({
  groups,
  activeGroupId,
  onSelectGroup,
  onCreateGroup
}: SidebarProps) {
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => {
    const value = query.trim().toLowerCase();
    if (!value) return groups;
    return groups.filter(
      (group) =>
        group.name.toLowerCase().includes(value) ||
        group.city.toLowerCase().includes(value)
    );
  }, [groups, query]);

  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-row">
          <div className="brand-mark">
            <Icon name="spark" size={20} />
          </div>
          <div>
            <div className="brand-name">PRISM</div>
            <div className="brand-sub">Plan trips with your group</div>
          </div>
        </div>
      </div>

      <div className="sidebar-actions">
        <button className="btn btn-primary" type="button" onClick={onCreateGroup}>
          <Icon name="plus" size={16} />
          New trip
        </button>
        <button className="btn btn-ghost" type="button" title="Invite people">
          <Icon name="users" size={16} />
        </button>
      </div>

      <label className="search-box">
        <Icon name="search" size={17} />
        <input
          aria-label="Search trips"
          placeholder="Search trips"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </label>

      <div className="group-list">
        {filtered.length === 0 ? (
          <div className="empty-note">No trips match “{query}”.</div>
        ) : (
          filtered.map((group) => (
            <button
              key={group.id}
              className={`group-item ${group.id === activeGroupId ? "active" : ""}`}
              type="button"
              onClick={() => onSelectGroup(group.id)}
            >
              <span
                className="group-avatar"
                style={{ backgroundColor: group.accent }}
              >
                {initials(group.name)}
              </span>
              <span className="group-copy">
                <span className="group-top">
                  <span className="group-name">{group.name}</span>
                  <span className="group-time">{group.dates}</span>
                </span>
                <span className="group-meta">{group.lastMessage}</span>
              </span>
              {group.unread ? <span className="unread">{group.unread}</span> : null}
            </button>
          ))
        )}
      </div>

      <div className="sidebar-footer">
        <div className="avatar">IS</div>
        <div>
          <strong>Ishan</strong>
          <span>Plan Pod lead</span>
        </div>
      </div>
    </aside>
  );
}

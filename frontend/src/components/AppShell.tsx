"use client";

import { useState } from "react";
import { ChatThread } from "@/components/ChatThread";
import { Composer } from "@/components/Composer";
import { Icon } from "@/components/Icon";
import { PlanModal } from "@/components/PlanModal";
import { PlanningSidebar } from "@/components/PlanningSidebar";
import { Sidebar } from "@/components/Sidebar";
import {
  groups as seedGroups,
  messages as seedMessages,
  planItems as seedPlanItems,
  planNodes
} from "@/lib/mock/data";
import type { Group, Message, PlanItem } from "@/lib/types";

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

function nowTime() {
  return new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit"
  });
}

export function AppShell() {
  const [groups, setGroups] = useState<Group[]>(seedGroups);
  const [activeGroupId, setActiveGroupId] = useState(seedGroups[0].id);
  const [messagesByGroup, setMessagesByGroup] =
    useState<Record<string, Message[]>>(() => clone(seedMessages));
  const [planItemsByGroup, setPlanItemsByGroup] =
    useState<Record<string, PlanItem[]>>(() => clone(seedPlanItems));
  const [planOpen, setPlanOpen] = useState(false);

  const activeGroup =
    groups.find((group) => group.id === activeGroupId) ?? groups[0];
  const activeMessages = messagesByGroup[activeGroup.id] ?? [];
  const activePlanItems = planItemsByGroup[activeGroup.id] ?? [];

  function addMessage(groupId: string, message: Message) {
    setMessagesByGroup((current) => ({
      ...current,
      [groupId]: [...(current[groupId] ?? []), message]
    }));
  }

  function handleSend(text: string) {
    const groupId = activeGroup.id;
    const lower = text.toLowerCase();

    addMessage(groupId, {
      id: `local-${Date.now()}`,
      groupId,
      author: "You",
      body: text,
      time: nowTime(),
      kind: "text",
      isMine: true
    });

    if (lower.startsWith("#show options for")) {
      const planning =
        planItemsByGroup[groupId]
          ?.filter((item) => item.status === "planning")
          .map((item) => item.title)
          .join(", ") || "nothing yet";
      window.setTimeout(() => {
        addMessage(groupId, {
          id: `sys-${Date.now()}`,
          groupId,
          author: "PRISM",
          body: `Currently planning: ${planning}.`,
          time: nowTime(),
          kind: "system"
        });
      }, 180);
      return;
    }

    if (lower.startsWith("#discuss")) {
      const topic = text.replace(/^#discuss\s*/i, "").trim() || "a new gap";
      setPlanItemsByGroup((current) => ({
        ...current,
        [groupId]: [
          ...(current[groupId] ?? []),
          {
            id: `chat-${Date.now()}`,
            title: topic,
            meta: "Added from chat",
            day: "Day 2",
            category: "Plan",
            status: "planning"
          }
        ]
      }));
      window.setTimeout(() => {
        addMessage(groupId, {
          id: `sys-${Date.now()}`,
          groupId,
          author: "PRISM",
          body: `Moved to Planning: ${topic}. Poll placeholder added to the board.`,
          time: nowTime(),
          kind: "system"
        });
      }, 180);
      return;
    }

    if (lower.startsWith("#create split")) {
      window.setTimeout(() => {
        addMessage(groupId, {
          id: `sys-${Date.now()}`,
          groupId,
          author: "PRISM",
          body: "Split builder is mocked for now. The real flow will ask for title, amount and members.",
          time: nowTime(),
          kind: "system"
        });
      }, 180);
      return;
    }

    if (lower.startsWith("#pay for")) {
      window.setTimeout(() => {
        addMessage(groupId, {
          id: `sys-${Date.now()}`,
          groupId,
          author: "PRISM",
          body: "Payment proof is mocked. The real flow will accept an image, PDF or link.",
          time: nowTime(),
          kind: "system"
        });
      }, 180);
      return;
    }

    if (lower.includes("@ai")) {
      window.setTimeout(() => {
        addMessage(groupId, {
          id: `ai-${Date.now()}`,
          groupId,
          author: "PRISM AI",
          body: "I can help with that. In the real app I will route this through the tool registry, validate the inputs, and show the options here.",
          time: nowTime(),
          kind: "text",
          isAi: true
        });
      }, 450);
    }
  }

  function handleCreateGroup() {
    const id = `trip-${Date.now()}`;
    const newGroup: Group = {
      id,
      name: "New Trip",
      city: "Goa",
      dates: "Dates TBD",
      members: 1,
      lastMessage: "Group created. Invite your people.",
      accent: "#1a73e8"
    };
    setGroups((current) => [newGroup, ...current]);
    setMessagesByGroup((current) => ({
      ...current,
      [id]: [
        {
          id: `welcome-${Date.now()}`,
          groupId: id,
          author: "PRISM",
          body: "Group created. Add dates, invite members, and start your shell plan.",
          time: nowTime(),
          kind: "system"
        }
      ]
    }));
    setPlanItemsByGroup((current) => ({
      ...current,
      [id]: [
        {
          id: `new-${Date.now()}`,
          title: "Shell plan",
          meta: "Waiting for members",
          day: "Day 1",
          category: "Plan",
          status: "unplanned"
        }
      ]
    }));
    setActiveGroupId(id);
  }

  return (
    <>
      <div className="app">
        <Sidebar
          groups={groups}
          activeGroupId={activeGroup.id}
          onSelectGroup={setActiveGroupId}
          onCreateGroup={handleCreateGroup}
        />

        <main className="chat">
          <header className="chat-header">
            <div className="chat-heading">
              <div className="chat-icon">
                <Icon name="message" size={19} />
              </div>
              <button
                className="chat-title"
                type="button"
                onClick={() => setPlanOpen(true)}
                title="Open the full merged plan"
              >
                <h1>{activeGroup.name}</h1>
                <p>
                  {activeGroup.city} · {activeGroup.dates} ·{" "}
                  {activeGroup.members} members
                </p>
              </button>
            </div>
            <div className="header-actions">
              <select
                className="mobile-trip-select"
                aria-label="Switch trip"
                value={activeGroup.id}
                onChange={(event) => setActiveGroupId(event.target.value)}
              >
                {groups.map((group) => (
                  <option key={group.id} value={group.id}>
                    {group.name}
                  </option>
                ))}
              </select>
              <span className="pill pill-blue">
                <Icon name="compass" size={13} />
                Phase 2
              </span>
              <span className="pill">
                <Icon name="users" size={13} />
                {activeGroup.members}
              </span>
              <button
                className="btn btn-small"
                type="button"
                onClick={() => setPlanOpen(true)}
              >
                <Icon name="plan" size={15} />
                <span>View plan</span>
              </button>
            </div>
          </header>

          <ChatThread messages={activeMessages} />

          <Composer onSend={handleSend} />
        </main>

        <PlanningSidebar
          items={activePlanItems}
          onOpenPlan={() => setPlanOpen(true)}
        />
      </div>

      <PlanModal
        open={planOpen}
        group={activeGroup}
        items={activePlanItems}
        nodes={activeGroup.id === "goa" ? planNodes : []}
        onClose={() => setPlanOpen(false)}
      />
    </>
  );
}

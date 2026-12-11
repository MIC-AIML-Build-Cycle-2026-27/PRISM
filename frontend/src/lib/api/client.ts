import { groups, messages, planItems } from "@/lib/mock/data";
import type { Group, Message, PlanItem } from "@/lib/types";

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

export const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK !== "false";

function delay<T>(value: T, ms = 80): Promise<T> {
  if (!USE_MOCK) return Promise.resolve(value);
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

export async function listGroups(): Promise<Group[]> {
  return delay(groups);
}

export async function getMessages(groupId: string): Promise<Message[]> {
  return delay(messages[groupId] ?? []);
}

export async function getPlanItems(groupId: string): Promise<PlanItem[]> {
  return delay(planItems[groupId] ?? []);
}

export async function sendMessage(
  groupId: string,
  body: string
): Promise<Message> {
  return delay({
    id: `local-${Date.now()}`,
    groupId,
    author: "You",
    body,
    time: new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit"
    }),
    kind: "text",
    isMine: true
  });
}

export async function askAi(groupId: string, body: string): Promise<Message> {
  return delay({
    id: `ai-${Date.now()}`,
    groupId,
    author: "PRISM AI",
    body,
    time: new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit"
    }),
    kind: "text",
    isAi: true
  });
}

export async function votePoll(
  groupId: string,
  pollId: string,
  optionId: string | null
): Promise<void> {
  return delay(undefined);
}

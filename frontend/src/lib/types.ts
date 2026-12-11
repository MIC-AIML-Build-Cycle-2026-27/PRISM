export type PlanStatus = "planned" | "planning" | "unplanned";

export type Group = {
  id: string;
  name: string;
  city: string;
  dates: string;
  members: number;
  lastMessage: string;
  unread?: number;
  accent: string;
};

export type PollOption = {
  id: string;
  label: string;
  price: string;
  tag?: "Cheapest" | "Recommended" | "Nearest";
};

export type Poll = {
  id: string;
  title: string;
  subtitle?: string;
  options: PollOption[];
  pinned?: boolean;
};

export type SplitShare = {
  name: string;
  amount: string;
  paid: boolean;
};

export type Split = {
  id: string;
  title: string;
  total: string;
  paidBy: string;
  shares: SplitShare[];
};

export type MessageKind = "text" | "system" | "poll" | "split";

export type Message = {
  id: string;
  groupId: string;
  author: string;
  body: string;
  time: string;
  kind: MessageKind;
  isMine?: boolean;
  isAi?: boolean;
  poll?: Poll;
  split?: Split;
};

export type PlanItem = {
  id: string;
  title: string;
  meta: string;
  day: string;
  category: string;
  status: PlanStatus;
  price?: string;
};

export type PlanNode = {
  id: string;
  name: string;
  time: string;
  category: string;
  note?: string;
};

import type { Group, Message, PlanItem, PlanNode } from "@/lib/types";

export const groups: Group[] = [
  {
    id: "goa",
    name: "Goa Trip",
    city: "Goa",
    dates: "12–16 Dec",
    members: 5,
    lastMessage: "Aarav: Beach day or forts first?",
    unread: 2,
    accent: "#00796b"
  },
  {
    id: "mumbai",
    name: "Mumbai Weekend",
    city: "Mumbai",
    dates: "3–5 Jan",
    members: 4,
    lastMessage: "Meera: Train options are pinned.",
    accent: "#e37400"
  },
  {
    id: "chennai",
    name: "Chennai + Pondy",
    city: "Chennai",
    dates: "20–24 Feb",
    members: 6,
    lastMessage: "You: Let’s keep Marina Drive open.",
    accent: "#1a73e8"
  }
];

export const messages: Record<string, Message[]> = {
  goa: [
    {
      id: "g-1",
      groupId: "goa",
      author: "PRISM",
      body: "Shell plans merged. 2 overlaps need a decision.",
      time: "9:12",
      kind: "system"
    },
    {
      id: "g-2",
      groupId: "goa",
      author: "Aarav",
      body: "I want Baga on day 2 and a sunset at Chapora. Everything else is flexible.",
      time: "9:15",
      kind: "text"
    },
    {
      id: "g-3",
      groupId: "goa",
      author: "Meera",
      body: "Day 2 overlap: I picked Anjuna for the market. Can we do both?",
      time: "9:18",
      kind: "text"
    },
    {
      id: "g-4",
      groupId: "goa",
      author: "PRISM",
      body: "Overlap found: Day 2 afternoon",
      time: "9:19",
      kind: "poll",
      poll: {
        id: "poll-goa-day2",
        title: "Day 2 afternoon",
        subtitle: "Baga Beach vs Anjuna Market",
        pinned: true,
        options: [
          { id: "opt-1", label: "Baga Beach + Chapora sunset", price: "₹0", tag: "Recommended" },
          { id: "opt-2", label: "Anjuna Market + Vagator", price: "₹0", tag: "Cheapest" },
          { id: "opt-3", label: "Split the group and meet at Vagator", price: "₹250 cab", tag: "Nearest" }
        ]
      }
    },
    {
      id: "g-5",
      groupId: "goa",
      author: "Kabir",
      body: "Hotel shortlist is in the plan. I like the Candolim option.",
      time: "9:22",
      kind: "text"
    },
    {
      id: "g-6",
      groupId: "goa",
      author: "Ishaan",
      body: "Created a split for the villa deposit. Please check your share.",
      time: "9:24",
      kind: "split",
      isMine: true,
      split: {
        id: "split-goa-villa",
        title: "Villa deposit",
        total: "₹12,000",
        paidBy: "Ishaan",
        shares: [
          { name: "Ishaan", amount: "₹2,400", paid: true },
          { name: "Aarav", amount: "₹2,400", paid: false },
          { name: "Meera", amount: "₹2,400", paid: true },
          { name: "Kabir", amount: "₹2,400", paid: false },
          { name: "Riya", amount: "₹2,400", paid: false }
        ]
      }
    },
    {
      id: "g-7",
      groupId: "goa",
      author: "PRISM AI",
      body: "Day 2 can fit both if we move Anjuna to the morning and Baga to sunset. Want me to draft that?",
      time: "9:26",
      kind: "text",
      isAi: true
    }
  ],
  mumbai: [
    {
      id: "m-1",
      groupId: "mumbai",
      author: "PRISM",
      body: "Weekend plan is in planning. 3 gaps open.",
      time: "18:04",
      kind: "system"
    },
    {
      id: "m-2",
      groupId: "mumbai",
      author: "Meera",
      body: "Train options are pinned. Cheapest is the 6:10 AM Rajdhani.",
      time: "18:08",
      kind: "text"
    },
    {
      id: "m-3",
      groupId: "mumbai",
      author: "PRISM",
      body: "Choose the arrival window",
      time: "18:09",
      kind: "poll",
      poll: {
        id: "poll-mumbai-train",
        title: "Arrival window",
        subtitle: "Friday night vs Saturday morning",
        options: [
          { id: "m-opt-1", label: "Friday 22:30 arrival", price: "₹1,850", tag: "Recommended" },
          { id: "m-opt-2", label: "Saturday 06:10 arrival", price: "₹1,240", tag: "Cheapest" },
          { id: "m-opt-3", label: "Saturday 09:45 arrival", price: "₹1,420" }
        ]
      }
    }
  ],
  chennai: [
    {
      id: "c-1",
      groupId: "chennai",
      author: "You",
      body: "Let’s keep Marina Drive open for day 3.",
      time: "11:42",
      kind: "text",
      isMine: true
    },
    {
      id: "c-2",
      groupId: "chennai",
      author: "Riya",
      body: "Works. I’ll add Kapaleeshwarar and the lighthouse to my shell plan.",
      time: "11:45",
      kind: "text"
    },
    {
      id: "c-3",
      groupId: "chennai",
      author: "PRISM",
      body: "Shell plans are 4/6 complete. 2 members have not submitted yet.",
      time: "11:46",
      kind: "system"
    }
  ]
};

export const planItems: Record<string, PlanItem[]> = {
  goa: [
    {
      id: "p-1",
      title: "Arrive + Candolim check-in",
      meta: "Flight 6E-204 · 10:20",
      day: "Day 1",
      category: "Travel",
      status: "planned",
      price: "₹4,200"
    },
    {
      id: "p-2",
      title: "Candolim hotel shortlist",
      meta: "3 options · ₹4,800–6,200/night",
      day: "Day 1",
      category: "Stay",
      status: "planned",
      price: "₹18,600"
    },
    {
      id: "p-3",
      title: "Baga vs Anjuna",
      meta: "Overlap poll pinned in chat",
      day: "Day 2",
      category: "Activity",
      status: "planning"
    },
    {
      id: "p-4",
      title: "Chapora sunset",
      meta: "Cab from Baga · 18:10",
      day: "Day 2",
      category: "Activity",
      status: "planning",
      price: "₹450"
    },
    {
      id: "p-5",
      title: "South Goa day trip",
      meta: "No transport selected yet",
      day: "Day 3",
      category: "Travel",
      status: "unplanned"
    },
    {
      id: "p-6",
      title: "Departure transfer",
      meta: "Airport · 14:30",
      day: "Day 5",
      category: "Travel",
      status: "unplanned"
    }
  ],
  mumbai: [
    {
      id: "m-p-1",
      title: "Train to Mumbai",
      meta: "Poll pinned · 3 options",
      day: "Day 1",
      category: "Travel",
      status: "planning",
      price: "₹1,240–1,850"
    },
    {
      id: "m-p-2",
      title: "Bandra hotel",
      meta: "2 options shortlisted",
      day: "Day 1",
      category: "Stay",
      status: "planned",
      price: "₹5,400"
    },
    {
      id: "m-p-3",
      title: "Elephanta Caves",
      meta: "Ferry timing needs a decision",
      day: "Day 2",
      category: "Activity",
      status: "unplanned"
    }
  ],
  chennai: [
    {
      id: "c-p-1",
      title: "Marina Beach walk",
      meta: "Open slot · evening",
      day: "Day 3",
      category: "Activity",
      status: "planning"
    },
    {
      id: "c-p-2",
      title: "Kapaleeshwarar Temple",
      meta: "Morning · 1.5 hrs",
      day: "Day 2",
      category: "Activity",
      status: "planned"
    },
    {
      id: "c-p-3",
      title: "Pondicherry transfer",
      meta: "Bus or cab not chosen",
      day: "Day 4",
      category: "Travel",
      status: "unplanned"
    }
  ]
};

export const planNodes: PlanNode[] = [
  { id: "n-1", name: "Candolim hotel", time: "12:00", category: "Stay", note: "Check-in" },
  { id: "n-2", name: "Baga Beach", time: "15:30", category: "Activity" },
  { id: "n-3", name: "Chapora Fort", time: "17:45", category: "Activity", note: "Sunset" },
  { id: "n-4", name: "Anjuna Market", time: "10:30", category: "Market" },
  { id: "n-5", name: "Vagator", time: "13:30", category: "Activity" },
  { id: "n-6", name: "Airport transfer", time: "14:30", category: "Travel", note: "Day 5" }
];

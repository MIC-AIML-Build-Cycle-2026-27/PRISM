from app.schemas import Group, Message, PlanItem, PlanNode

MOCK_GROUPS: list[Group] = [
    Group(
        id="goa",
        name="Goa Trip",
        city="Goa",
        dates="12-16 Dec",
        members=5,
        lastMessage="Aarav: Beach day or forts first?",
        unread=2,
        accent="#0f766e",
    ),
    Group(
        id="mumbai",
        name="Mumbai Weekend",
        city="Mumbai",
        dates="3-5 Jan",
        members=4,
        lastMessage="Meera: Train options are pinned.",
        accent="#b45309",
    ),
    Group(
        id="chennai",
        name="Chennai + Pondy",
        city="Chennai",
        dates="20-24 Feb",
        members=6,
        lastMessage="You: Let's keep Marina Drive open.",
        accent="#2563eb",
    ),
]

MOCK_MESSAGES: dict[str, list[Message]] = {
    "goa": [
        Message(
            id="g-1",
            groupId="goa",
            author="PRISM",
            body="Shell plans merged. 2 overlaps need a decision.",
            time="9:12",
            kind="system",
        ),
        Message(
            id="g-2",
            groupId="goa",
            author="Aarav",
            body="I want Baga on day 2 and a sunset at Chapora.",
            time="9:15",
            kind="text",
        ),
        Message(
            id="g-3",
            groupId="goa",
            author="PRISM AI",
            body="Day 2 can fit both if we move Anjuna to the morning.",
            time="9:26",
            kind="text",
            isAi=True,
        ),
    ],
    "mumbai": [
        Message(
            id="m-1",
            groupId="mumbai",
            author="PRISM",
            body="Weekend plan is in planning. 3 gaps open.",
            time="18:04",
            kind="system",
        ),
        Message(
            id="m-2",
            groupId="mumbai",
            author="Meera",
            body="Train options are pinned. Cheapest is the 6:10 AM Rajdhani.",
            time="18:08",
            kind="text",
        ),
    ],
    "chennai": [
        Message(
            id="c-1",
            groupId="chennai",
            author="You",
            body="Let's keep Marina Drive open for day 3.",
            time="11:42",
            kind="text",
            isMine=True,
        ),
        Message(
            id="c-2",
            groupId="chennai",
            author="PRISM",
            body="Shell plans are 4/6 complete. 2 members have not submitted yet.",
            time="11:46",
            kind="system",
        ),
    ],
}

MOCK_PLAN_ITEMS: dict[str, list[PlanItem]] = {
    "goa": [
        PlanItem(
            id="p-1",
            title="Arrive + Candolim check-in",
            meta="Flight 6E-204 · 10:20",
            day="Day 1",
            category="Travel",
            status="planned",
            price="₹4,200",
        ),
        PlanItem(
            id="p-2",
            title="Candolim hotel shortlist",
            meta="3 options · ₹4,800-6,200/night",
            day="Day 1",
            category="Stay",
            status="planned",
            price="₹18,600",
        ),
        PlanItem(
            id="p-3",
            title="Baga vs Anjuna",
            meta="Overlap poll pinned in chat",
            day="Day 2",
            category="Activity",
            status="planning",
        ),
        PlanItem(
            id="p-4",
            title="South Goa day trip",
            meta="No transport selected yet",
            day="Day 3",
            category="Travel",
            status="unplanned",
        ),
    ],
    "mumbai": [
        PlanItem(
            id="m-p-1",
            title="Train to Mumbai",
            meta="Poll pinned · 3 options",
            day="Day 1",
            category="Travel",
            status="planning",
            price="₹1,240-1,850",
        ),
        PlanItem(
            id="m-p-2",
            title="Bandra hotel",
            meta="2 options shortlisted",
            day="Day 1",
            category="Stay",
            status="planned",
            price="₹5,400",
        ),
        PlanItem(
            id="m-p-3",
            title="Elephanta Caves",
            meta="Ferry timing needs a decision",
            day="Day 2",
            category="Activity",
            status="unplanned",
        ),
    ],
    "chennai": [
        PlanItem(
            id="c-p-1",
            title="Marina Beach walk",
            meta="Open slot · evening",
            day="Day 3",
            category="Activity",
            status="planning",
        ),
        PlanItem(
            id="c-p-2",
            title="Kapaleeshwarar Temple",
            meta="Morning · 1.5 hrs",
            day="Day 2",
            category="Activity",
            status="planned",
        ),
        PlanItem(
            id="c-p-3",
            title="Pondicherry transfer",
            meta="Bus or cab not chosen",
            day="Day 4",
            category="Travel",
            status="unplanned",
        ),
    ],
}

MOCK_PLAN_NODES: list[PlanNode] = [
    PlanNode(id="n-1", name="Candolim hotel", time="12:00", category="Stay", note="Check-in"),
    PlanNode(id="n-2", name="Baga Beach", time="15:30", category="Activity"),
    PlanNode(id="n-3", name="Chapora Fort", time="17:45", category="Activity", note="Sunset"),
]

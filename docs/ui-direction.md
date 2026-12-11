# UI direction

## Thesis

PRISM should feel like a calm Google Workspace product for a group trip: one shared room, one clear plan, and one obvious next action. Chat is the spine; the plan board is the reference.

## Visual world

- White and cool-grey surfaces, with a single Google blue accent.
- Roboto with a clear 11 / 12 / 13.5 / 19 / 24 scale.
- Cards 16, controls 12, chips and avatars full pill/circle.
- Borders do the structural work; elevation is soft and used sparingly.
- Material-style line icons, never emoji or Unicode stand-ins.
- Status colours are semantic only: green planned, amber planning, red unplanned.

## First viewport

- Left: trip list, search, and new-trip action.
- Centre: trip header, group conversation, polls, money split, and a fixed composer.
- Right: merged trip plan with Planned / Planning / Unplanned groups and an open-plan action.
- The conversation scrolls inside its own region. The header and composer never leave the viewport.

## Authority

Replace the earlier WhatsApp-like visual treatment. Keep the feature plan: group chat, shell-plan merge, overlap polls, status board, plan modal, AI routing, and money splits. The app remains mock-only.

## Target

The incumbent captures were taken at 1440x900 and 390x844 in the local temp evidence folder. No paid image-generation target was used; this is a code-first redesign against the brief and the current product. Visual matching is therefore an inspected build comparison, not a generated-image 1:1 claim.

## Finish

- Desktop 1440x900 and mobile 390x844.
- Chat scrolls independently; composer stays visible.
- Plan modal opens and is scrollable.
- Poll selection and split-paid states work locally.
- Typecheck/build and a rendered screenshot pass.

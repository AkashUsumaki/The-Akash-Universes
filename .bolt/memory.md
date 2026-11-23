# Project memory

## Product intent & audience

- Personal portfolio website for Akash (owner/user).
- Audience: recruiters, collaborators, visitors viewing work and contacting the owner.

## Brand personality & voice

- Personal, polished, production-grade presentation.

## Visual design & UX direction

- Themed "Sun/Home" hero experience; portrait cutout layered on the right side of the hero.
- Portrait is background-removed and must be responsive and properly contained across screen sizes.
- Contact entry points appear in multiple sections (Home, Contact); keep them consistent from shared profile data.
- Icons from lucide-react used for contact/social logos.
- Prefer responsive, well-contained imagery over fixed sizing.

## Decisions, constraints & rationale

- Contact channels: email `akashan54321@gmail.com`, Instagram `_mr_._unique_01`, LinkedIn `https://www.linkedin.com/in/akashkasiit`, GitHub `AkashUsumaki`.
- Phone/mobile number is intentionally excluded everywhere; do not reintroduce a phone icon or phone contact option.
- Profile/contact details are centralized and reused across Home and Contact sections to avoid drift.
- Global UI/framework constraints live in `.bolt/prompt` and are not restated here.

## Open questions & assumptions

- Assume the portrait asset path used in the hero remains stable; if replaced, update the hero layering.
- No explicit resume/CV link provided yet; may need one if requested.
- Exact placement/sizing of portrait on small screens may need further tuning if user reports issues.
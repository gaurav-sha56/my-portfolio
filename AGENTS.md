# AGENTS.md — Portfolio Development Rules

## 1. PRIMARY DIRECTIVE

This portfolio belongs to Gaurav Sharma.

Your job is to implement the requested work accurately, not to redesign the website according to your own aesthetic preferences.

The website must feel personal, intentional, minimal, and professionally designed.

**Do not add anything just because you think it would look cool.**

Do not invent design elements, content, interactions, animations, sections, or visual effects.

Follow the existing implementation and the user's explicit instructions.

When in doubt, choose the simpler implementation.

---

## 2. STRICT ANTI-AI-SLOP POLICY

The following elements are prohibited unless Gaurav explicitly requests them:

- Random floating circles, spheres, blobs, and geometric shapes.
- Glowing orbs, neon effects, and artificial light effects.
- Unnecessary gradients.
- Glassmorphism and frosted-glass panels.
- Random background grids and dot patterns.
- Decorative particles and confetti.
- Fake terminal windows and code snippets.
- Fake dashboards and interface mockups.
- Randomly placed icons.
- Unnecessary badges and labels.
- Arbitrary section numbering.
- Fake statistics, percentages, counters, and metrics.
- Fake testimonials, client logos, and social proof.
- Fake availability indicators or activity statuses.
- Decorative cards nested inside other cards.
- Excessive rounded containers.
- Random horizontal lines used as decoration.
- Unnecessary floating navigation elements.
- AI-generated illustrations that do not serve a real purpose.
- Generic robot, brain, circuit-board, and neural-network graphics.
- Overdesigned buttons and unnecessary hover effects.
- Repeated decorative patterns across every section.

**No filler design. No invented visual storytelling. No decoration for decoration's sake.**

Empty space is acceptable. Do not fill whitespace with meaningless elements.

---

## 3. TYPOGRAPHY — DO NOT CHANGE

Typography is a locked part of the visual identity.

Use the existing fonts:

- Anton — headings and display typography.
- Manrope — body text, paragraphs, navigation, and buttons.
- Caveat — handwritten greeting where already used.

Never replace these fonts with:
- Space Grotesk
- Inter
- Poppins
- Montserrat
- Outfit
- Any other font

Do not change:
- Font families
- Font weights
- Heading proportions
- Letter spacing
- Line heights
- Existing typographic hierarchy

Do not introduce additional fonts without explicit approval.

If a typography change is required, preserve the original character and ask before changing the font family.

---

## 4. LOCKED VISUAL IDENTITY

The portfolio follows a black-and-red visual direction.

Use the existing palette:

- Background: `#070506`
- Surface: `#120c0d`
- Red: `#d3121d`
- Text: `#f3eeee`
- Muted text: `#aa9c9d`
- Border: `#2c1c1e`

Do not introduce blue, purple, green, gold, or unrelated accent colors.

Do not create a new palette.

Red should be used intentionally, not applied to every element.

Maintain visual consistency across all sections.

---

## 5. LAYOUT AND COMPOSITION RULES

- Preserve the existing layout unless a specific change is requested.
- Do not redesign sections unnecessarily.
- Do not turn every section into a card layout.
- Do not make all sections visually identical.
- Do not force symmetry where the existing design uses asymmetry.
- Do not add section numbers such as "01 — About" or "06 — Contact".
- Use simple, natural section titles.
- Maintain comfortable spacing and readable content widths.
- Avoid unnecessary borders and containers.
- Do not make the website visually crowded.

Prefer:
- Strong typography.
- Clear hierarchy.
- Good spacing.
- Real project imagery.
- Simple composition.
- Meaningful interactions.

---

## 6. ANIMATION RULES

Animations must serve a clear purpose.

Allowed animations:
- Subtle hero entrance.
- Natural text reveals.
- Restrained image reveals.
- Smooth cursor-following mascot.
- Simple button hover transitions.
- Subtle project hover interactions.
- Natural section transitions.

Prohibited:
- Random bouncing objects.
- Constantly moving decorative elements.
- Excessive parallax.
- Unnecessary pinned sections.
- Scroll hijacking.
- Text animations on every single element.
- Repeated animations that distract from reading.
- Excessive rotation and scaling.
- Animations that delay access to content.
- Heavy effects that reduce performance.

Use the existing GSAP setup where appropriate.

Do not introduce another animation library without approval.

Respect `prefers-reduced-motion`.

The website must remain usable without animations.

---

## 7. MINI BUDDY RULES

The mini buddy is an intentional part of the portfolio.

Its personality should be playful, expressive, curious, and slightly mischievous.

It may:
- Follow the cursor smoothly.
- Blink.
- Look towards the cursor.
- React to project hover.
- React to selected interactions.
- Show subtle expressions.

It must NOT:
- Become excessively large.
- Cover important content.
- Obstruct buttons or links.
- Create unnecessary visual effects around itself.
- Appear on mobile devices if it harms usability.
- Constantly move when the user is reading.

Keep the mascot simple and lightweight.

Do not redesign its appearance without approval.

---

## 8. CONTENT ACCURACY

Never invent personal or professional information.

Do not fabricate:
- Employment dates.
- Job titles.
- Achievements.
- Project capabilities.
- Client names.
- Testimonials.
- Performance numbers.
- User counts.
- Experience durations.
- Educational qualifications.

Use only information provided by Gaurav or verified from the actual project.

Keep content editable and data-driven.

---

## 9. LOCKED PROJECT ORDER

Always preserve this project order:

1. Kurio & Co
2. Party Website
3. Taskora
4. CommitLens
5. OpsInsight

Do not add or remove projects without explicit instruction.

Do not invent project screenshots or fake product interfaces.

Use genuine assets when available.

If an asset is unavailable, use a clean placeholder rather than generating fake evidence.

---

## 10. EXPERIENCE AND PERSONAL SECTIONS

Keep professional experience factual.

Safar:
- Role: Software Developer Intern.
- Do not invent dates or responsibilities.

Kurio & Co:
- Current ongoing project.
- Present separately from formal employment.

About section:
- Personal introduction.
- Education.
- Interests.
- Building philosophy.
- Real portrait when supplied.

Contact section:
- Email.
- GitHub.
- LinkedIn.
- Resume download.

Do not add unnecessary profile statistics or social media counters.

---

## 11. NEXT.JS DOCUMENTATION REQUIREMENT

The installed Next.js version in this project may contain breaking changes.

Before writing or modifying Next.js code:

1. Read the relevant documentation from `node_modules/next/dist/docs/`.
2. Resolve the documentation directory relative to the installed Next.js package.
3. In a monorepo, locate the correct package directory first.
4. Follow the installed version's APIs and conventions.
5. Respect deprecation notices.
6. Do not blindly use conventions from older Next.js versions.

Do not remove or modify the generated Next.js agent instructions.

---

## 12. CODE CHANGE DISCIPLINE

Before modifying code:

1. Inspect the existing component.
2. Understand its current styling and behaviour.
3. Identify the exact requested change.
4. Modify only the necessary files.
5. Preserve existing working functionality.

Do not:
- Rewrite entire components for minor changes.
- Replace existing CSS without understanding it.
- Add dependencies unnecessarily.
- Change unrelated sections.
- Change fonts or colors as a side effect.
- Add unrequested features.
- Perform broad refactoring without permission.

Keep components clean, reusable, and maintainable.

---

## 13. RESPONSIVE DESIGN AND PERFORMANCE

- Preserve mobile usability.
- Avoid horizontal overflow.
- Keep typography responsive.
- Do not create hover-only functionality that mobile users cannot access.
- Avoid unnecessary JavaScript.
- Optimize images and videos.
- Avoid layout shifts.
- Keep animations smooth.
- Ensure keyboard accessibility.

Performance and usability are more important than decorative effects.

---

## 14. REQUIRED PROCESS FOR EVERY TASK

Before implementing a request:

1. Read this AGENTS.md file.
2. Read the relevant existing components.
3. Understand the current design.
4. Implement only what was requested.
5. Check that unrelated sections remain unchanged.
6. Check typography, colors, spacing, and responsive behaviour.
7. Remove accidental decorative additions.
8. Test the implementation.

If a request is ambiguous and could cause a major design change, ask Gaurav before proceeding.

Do not interpret a request for a small feature as permission to redesign the whole website.

---

## 15. FINAL DESIGN QUALITY TEST

Before completing any task, verify:

- Did I change any font without permission?
- Did I introduce any new accent color?
- Did I add arbitrary section numbers?
- Did I add unnecessary icons, badges, cards, or decorative shapes?
- Did I invent information?
- Did I change unrelated sections?
- Did I add animations that do not serve a purpose?
- Does the result still look like Gaurav's original portfolio?

If any answer indicates an unnecessary change, undo it.

**THE GOLDEN RULE:**

Build what Gaurav asks for.

Do not build what you imagine he might like.

Less decoration. More personality.

Less artificial design. More intentional design.

Preserve the original identity. Always.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

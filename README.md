# WCAG 2.2 Practical Developer Checklist (Level A & AA)

Maintained by **[Practa11y](https://github.com/practa11y)** (`PRACTA11Y LTD`, UK). A concise, engineering-first checklist for shipping accessible web apps aligned with **WCAG 2.2 Level A & AA**.

## 1. Perceivable
- [ ] **Text alternatives (1.1.1):** Every meaningful image, icon button, and SVG has accurate `alt` text or an accessible name; decorative visuals use `alt=""` or `aria-hidden="true"`.
- [ ] **Captions & transcripts (1.2.1–1.2.5):** Pre-recorded video has captions; audio-only media has transcripts.
- [ ] **Semantic structure (1.3.1):** Use real headings (`h1`–`h6` in order), landmarks (`header`, `nav`, `main`, `footer`), lists, and `<label for="...">` on every form input.
- [ ] **Color & contrast (1.4.1, 1.4.3, 1.4.11):** Never rely on color alone; text contrast is at least **4.5:1** (3:1 for large text) and UI component/focus borders are at least **3:1**.
- [ ] **Reflow & zoom (1.4.4, 1.4.10):** Content stays usable at 200% text zoom and 320px viewport width without horizontal scrolling.

## 2. Operable
- [ ] **Full keyboard access (2.1.1, 2.1.2):** Every interactive control works with `Tab`, `Shift+Tab`, `Enter`, `Space`, and arrow keys, with zero keyboard traps.
- [ ] **Skip link & clear page titles (2.4.1, 2.4.2):** Include a "Skip to main content" link and unique, descriptive `<title>` values.
- [ ] **Visible, unobscured focus (2.4.7, 2.4.11 — WCAG 2.2):** Focused elements always show a clear focus indicator and are never hidden behind sticky headers, footers, or cookie banners.
- [ ] **Dragging alternatives (2.5.7 — WCAG 2.2):** Any drag-and-drop interaction also works with a single-pointer click/tap alternative.
- [ ] **Target size (2.5.8 — WCAG 2.2):** Interactive touch/click targets are at least **24 × 24 CSS px** (or have adequate spacing).

## 3. Understandable
- [ ] **Language attribute (3.1.1):** `<html lang="en">` (or appropriate BCP 47 tag) is set.
- [ ] **Consistent help (3.2.6 — WCAG 2.2):** Help links, contact details, or chat triggers appear in a consistent location across pages.
- [ ] **Error identification & recovery (3.3.1, 3.3.3):** Form errors clearly state what went wrong in text and how to fix it, programmatically tied to the field with `aria-describedby`.
- [ ] **Redundant entry (3.3.7 — WCAG 2.2):** Don't make users re-enter information already provided in the same multi-step flow.
- [ ] **Accessible authentication (3.3.8 — WCAG 2.2):** Allow password managers, copy/paste, passkeys, or magic links without cognitive puzzle tests.

## 4. Robust
- [ ] **Valid semantics & ARIA (4.1.2):** Prefer native HTML (`<button>`, `<a href>`, `<input>`) over custom `<div>` widgets; keep `aria-expanded`, `aria-controls`, and roles accurate.
- [ ] **Status messages (4.1.3):** Announce toasts, inline validation summaries, and loading states via `role="status"` or `aria-live="polite"`.

---

### About Practa11y
Built by **PRACTA11Y LTD** (UK Company No. 17632303) — practical digital accessibility tools and WCAG 2.2 services.
- LinkedIn: https://www.linkedin.com/company/practa11y/
- Bluesky: https://bsky.app/profile/practa11y.bsky.social
- YouTube: https://www.youtube.com/@practa11y
- Contact: practa11y@outlook.com































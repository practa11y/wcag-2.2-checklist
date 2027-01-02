# JAWS verification checklist

Use JAWS on Windows with Chrome, Firefox, or Edge. The JAWS modifier is Insert on the desktop layout, or Caps Lock on the laptop layout.

Commands below are from [JAWS Hotkeys, Freedom Scientific](https://www.freedomscientific.com/training/jaws/hotkeys/).

## Key commands

| Task | Desktop command | Laptop command |
| --- | --- | --- |
| Say window title | Insert+T | Caps Lock+T |
| Say current line / focused item context | Insert+Up Arrow | Caps Lock+I |
| List headings | Insert+F6 | Insert+F6 |
| List form fields | Insert+F5 | Insert+F5 |
| List links | Insert+F7 | Insert+F7 |
| Next heading | H | H |
| Next form control | F | F |
| Next button | B | B |
| Next edit box | E | E |
| Next region | R | R |
| Move to main region | Q | Q |
| Enter Forms Mode | Enter | Enter |
| Exit Forms Mode | Num Pad Plus | Num Pad Plus |
| Virtual HTML Features | Insert+F3 | Insert+F3 |

Add Shift to a navigation quick key to move to the previous item of that type. Quick keys do not work while Forms Mode is on.

## Checks mapped to WCAG 2.2

### 1.3.1 Info and Relationships / 2.4.6 Headings and Labels

1. Press Insert+F6 and move through the headings list.
2. Press H and Shift+H on the page.
3. Expected: heading levels match the visual sections.

### 2.1.1 Keyboard / 2.4.3 Focus Order / 2.4.7 Focus Visible

1. Press Tab and Shift+Tab through every control.
2. Expected: JAWS announces the focused control’s name, role, and state, and a visible indicator is present.

### 2.4.11 Focus Not Obscured (Minimum)

1. Keep sticky headers, footers, and banners visible.
2. Tab to controls near the edges of the viewport.
3. Expected: the control JAWS announces is at least partly visible.

### 2.4.13 Focus Appearance

1. Tab through controls and confirm a visible indicator.
2. JAWS does not measure indicator size or contrast. Record this as a visual check.

### 2.5.7 Dragging Movements

1. Press B to find Move up, Move down, or increment buttons.
2. Activate with Enter or Space.
3. Expected: JAWS announces the button name and any resulting status message.

JAWS also documents Windows Key+Ctrl+Equals for ARIA drag-and-drop. Prefer a visible single-pointer alternative; do not treat the JAWS drag command as a substitute for 2.5.7.

### 2.5.8 Target Size (Minimum)

1. Measure targets separately.
2. With JAWS, confirm each compact control has one accessible name.

### 3.2.6 Consistent Help

1. Press R to move through regions, then Insert+F7 to list links.
2. Repeat on several pages in the same set.
3. Expected: help mechanisms keep the same relative order.

### 1.3.5 Identify Input Purpose / 3.3.2 Labels or Instructions / 3.3.7 Redundant Entry

1. Press Insert+F5 to list form fields.
2. Expected: labels are announced. Later steps announce reused values rather than empty required fields, unless an exception applies.
3. Confirm the visible label still announces. Autofill is not proof of 1.3.5.

### 2.5.3 Label in Name

1. Press B for buttons and Insert+F7 to list links.
2. Expected: the announced name includes the visible words on the control.

### 3.3.1 Error Identification / 3.3.3 Error Suggestion

1. Submit the form with missing and invalid values.
2. Read any error summary, then move to each invalid field with F or E.
3. Expected: JAWS announces the field and the error text, including a correction when one is known.

### 3.3.8 Accessible Authentication (Minimum)

1. Move to the password and one-time-code fields with E or Tab.
2. If Forms Mode is on, paste with Ctrl+V.
3. Expected: the field label is announced and paste is accepted.

### 3.3.4 Error Prevention (Legal, Financial, Data)

1. Complete a payment, booking, or delete flow.
2. Expected: JAWS announces a review step, change links, or a confirmation control before the action is final.

### 4.1.2 Name, Role, Value / 4.1.3 Status Messages

1. Operate widgets with Tab, arrows, Enter, and Space.
2. Trigger a search, save, or cart update that does not move focus.
3. Expected: name, role, and state are announced. Status messages are spoken without moving focus.

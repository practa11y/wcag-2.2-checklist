# NVDA verification checklist

Use NVDA on Windows with Chrome, Firefox, or Edge. The NVDA modifier is Insert or Caps Lock, depending on the keyboard layout setting.

Commands below are from the [NVDA Commands Quick Reference](https://api.nvaccess.org/documentation/en/keyCommands.html).

## Key commands

| Task | Command |
| --- | --- |
| Report current focus | NVDA+Tab |
| Report window title | NVDA+T |
| Toggle browse mode and focus mode | NVDA+Space |
| Next heading | H |
| Next landmark | D |
| Next form field | F |
| Next button | B |
| Next edit field | E |
| Elements list | NVDA+F7 |
| Move to next item in browse mode | Down Arrow |
| Activate the focused control | Enter or Space |

Add Shift to a single-letter browse-mode command to move to the previous item of that type.

## Checks mapped to WCAG 2.2

### 1.3.1 Info and Relationships / 2.4.6 Headings and Labels

1. Press H and Shift+H to move through headings.
2. Press NVDA+F7 and open the Headings list.
3. Expected: each heading is announced with its level, and the outline matches the visual sections.

### 2.1.1 Keyboard / 2.4.3 Focus Order / 2.4.7 Focus Visible

1. Press Tab and Shift+Tab through every control.
2. Press NVDA+Tab on each stop.
3. Expected: NVDA announces the same control that has the visible focus indicator, including name, role, and state.

### 2.4.11 Focus Not Obscured (Minimum)

1. Keep sticky headers, footers, cookie banners, and chat launchers visible.
2. Tab to a field near the top and bottom of the viewport.
3. Press NVDA+Tab.
4. Expected: the announced control is at least partly visible. If NVDA announces a field you cannot see at all, record a 2.4.11 failure.

### 2.4.13 Focus Appearance

1. Tab to each control and confirm a visible indicator.
2. This is a visual check. NVDA does not measure indicator size or contrast.
3. Expected: the control NVDA announces is the one showing the indicator.

### 2.5.7 Dragging Movements

1. Find reorder, slider, or drag-and-drop tasks.
2. Use B or Tab to reach Move up, Move down, or increment buttons.
3. Activate with Enter or Space.
4. Expected: NVDA announces the control name, and any status message is spoken after the move.

### 2.5.8 Target Size (Minimum)

1. This is primarily a pointer and measurement check.
2. With NVDA, confirm each compact control still has one accessible name.
3. Expected: expanding a hit area does not create a second announced control.

### 3.2.6 Consistent Help

1. Press D to move through landmarks, then K or Tab through help links.
2. Repeat on at least three pages in the same set.
3. Expected: Help, Contact, and chat controls are announced in the same relative order.

### 1.3.5 Identify Input Purpose / 3.3.2 Labels or Instructions / 3.3.7 Redundant Entry

1. Press F or E to move through form fields.
2. Expected: each field announces its label. Later steps announce a reused value rather than an empty required field, unless an exception applies.
3. Input purpose is a programmatic property. Confirm the visible label still announces; do not treat autofill as proof of 1.3.5.

### 2.5.3 Label in Name

1. Press B for buttons and K for links, or Tab to each control.
2. Press NVDA+Tab.
3. Expected: the announced name includes the visible words on the control.

### 3.3.1 Error Identification / 3.3.3 Error Suggestion

1. Submit the form with missing and invalid values.
2. If focus moves to an error summary, read it with Down Arrow.
3. Press F or E to reach each invalid field.
4. Expected: NVDA announces the field and the error text, including how to correct the value when a correction is known.

### 3.3.8 Accessible Authentication (Minimum)

1. Tab to username, password, and one-time-code fields.
2. Paste with Control+V.
3. Expected: NVDA announces the field label. Paste is accepted. Password characters are not spoken unless the user has enabled that verbosity setting.

### 3.3.4 Error Prevention (Legal, Financial, Data)

1. Complete a payment, booking, or delete flow.
2. Expected: NVDA announces a review step, change links, or a confirmation control before the action is final.

### 4.1.2 Name, Role, Value / 4.1.3 Status Messages

1. Operate custom widgets with Tab, arrows, Enter, and Space.
2. Trigger a search, save, or cart update that does not move focus.
3. Expected: name, role, and state are announced. Status messages are spoken without moving focus.

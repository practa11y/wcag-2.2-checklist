# TalkBack verification checklist

Use TalkBack with Chrome on Android. Commands below are from [Use TalkBack gestures](https://support.google.com/accessibility/android/answer/6151827?hl=en), TalkBack 9.1 and later.

Turn TalkBack on in Settings > Accessibility > TalkBack. Gesture assignments can be customised; these steps use the default gestures.

## Gestures

| Task | Default gesture |
| --- | --- |
| Next item | Swipe right |
| Previous item | Swipe left |
| Explore by touch | Drag one finger on the screen |
| Activate the focused item | Double-tap |
| Next reading control | Swipe up then down |
| Previous reading control | Swipe down then up |
| Change the selected reading-control value | Swipe up or down |
| Scroll | Two-finger swipe |
| TalkBack menu | Swipe down then right, or three-finger tap on devices that support multi-finger gestures |
| Copy text in the focused item | Three-finger double tap |
| Paste | Three-finger triple tap |

Use reading controls to move by headings, links, or controls when those options are available on the device.

## Checks mapped to WCAG 2.2

### 1.3.1 Info and Relationships / 2.4.6 Headings and Labels

1. Swipe up then down until the reading control is Headings.
2. Swipe down to move to the next heading.
3. Expected: each heading is announced with its level.

### 2.1.1 Keyboard / 2.4.3 Focus Order

1. If a hardware keyboard is attached, Tab through controls.
2. Otherwise swipe right through the page.
3. Expected: the reading order matches the task order.

### 2.4.7 Focus Visible / 2.4.11 Focus Not Obscured (Minimum)

1. These are primarily visual and keyboard checks.
2. Move TalkBack focus to a control near sticky chrome.
3. Expected: the announced control is on screen and not entirely hidden.

### 2.4.13 Focus Appearance

1. Confirm a visible focus indicator when a hardware keyboard is used.
2. TalkBack does not measure indicator size or contrast.

### 2.5.7 Dragging Movements

1. Find drag tasks such as reordering.
2. Swipe to Move up, Move down, or increment buttons and double-tap.
3. Expected: the control name is announced, and the task completes without a drag gesture.

### 2.5.8 Target Size (Minimum)

1. This is a pointer and measurement check.
2. Explore compact controls by touch and confirm each has one accessible name.

### 3.2.6 Consistent Help

1. Use reading controls or swipe through links.
2. Repeat on several pages in the same set.
3. Expected: help mechanisms appear in the same relative order.

### 1.3.5 Identify Input Purpose / 3.3.2 Labels or Instructions / 3.3.7 Redundant Entry

1. Move through form fields.
2. Expected: each field announces its label. Later steps announce reused values unless an exception applies.
3. Confirm the visible label still announces. Autofill is not proof of 1.3.5.

### 2.5.3 Label in Name

1. Swipe to each button and link.
2. Expected: the announced name includes the visible words on the control.

### 3.3.1 Error Identification / 3.3.3 Error Suggestion

1. Submit the form with missing and invalid values.
2. Read any error summary, then move to each invalid field.
3. Expected: TalkBack announces the field and the error text, including a correction when one is known.

### 3.3.8 Accessible Authentication (Minimum)

1. Focus the password or one-time-code field and double-tap to edit.
2. Paste with the default TalkBack paste gesture, three-finger triple tap, or a hardware keyboard paste command.
3. Expected: the field label is announced and paste is accepted.

### 3.3.4 Error Prevention (Legal, Financial, Data)

1. Complete a payment, booking, or delete flow.
2. Expected: TalkBack announces a review step, change links, or a confirmation control before the action is final.

### 4.1.2 Name, Role, Value / 4.1.3 Status Messages

1. Swipe to each custom widget and double-tap to operate it.
2. Trigger a search, save, or cart update that does not move focus.
3. Expected: name, role, and state are announced. Status messages are spoken without moving TalkBack focus.

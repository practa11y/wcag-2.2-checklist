# VoiceOver on iOS and iPadOS verification checklist

Use VoiceOver with Safari on iPhone or iPad. Commands below are from Apple’s iPhone guides:

- [Use VoiceOver gestures](https://support.apple.com/guide/iphone/use-voiceover-gestures-iph3e2e2281/ios)
- [Control VoiceOver using the rotor](https://support.apple.com/guide/iphone/control-voiceover-using-the-rotor-iph3e2e3a6d/ios)
- [About the VoiceOver rotor](https://support.apple.com/en-us/111796)
- [Use VoiceOver in apps](https://support.apple.com/guide/iphone/use-voiceover-in-apps-iphe4ee74be8/ios)

Turn VoiceOver on in Settings > Accessibility > VoiceOver.

## Gestures

| Task | Gesture |
| --- | --- |
| Select and speak an item | Tap the item |
| Next item | Swipe right |
| Previous item | Swipe left |
| Activate the selected item | Double-tap |
| Choose a rotor setting | Two-finger rotation |
| Move to the next or previous rotor item | Swipe down or swipe up |
| Scroll down one page | Three-finger swipe up |
| Scroll up one page | Three-finger swipe down |
| Pause or continue speaking | Two-finger tap |
| Open the Item Chooser | Two-finger triple tap |

In Safari, set the rotor to Headings, Links, Form Controls, or Landmarks, then swipe up or down to jump by that type.

## Checks mapped to WCAG 2.2

### 1.3.1 Info and Relationships / 2.4.6 Headings and Labels

1. Set the rotor to Headings and swipe down through the page.
2. Expected: each heading is announced with its level.

### 2.1.1 Keyboard / 2.4.3 Focus Order

1. If a hardware keyboard is attached, Tab through controls.
2. Otherwise swipe right through the page.
3. Expected: the reading order matches the visual and task order.

### 2.4.7 Focus Visible / 2.4.11 Focus Not Obscured (Minimum)

1. These are primarily visual and keyboard checks.
2. With VoiceOver, swipe to a control near sticky chrome.
3. Expected: the announced control is the one on screen, and it is not entirely hidden.

### 2.4.13 Focus Appearance

1. Confirm a visible focus indicator when a hardware keyboard is used.
2. VoiceOver on iOS does not measure indicator size or contrast.

### 2.5.7 Dragging Movements

1. Find drag tasks such as reordering.
2. Swipe to Move up, Move down, or increment buttons and double-tap.
3. Expected: the control name is announced, and the task completes without a drag gesture.

### 2.5.8 Target Size (Minimum)

1. This is a pointer and measurement check.
2. Explore compact controls by touch and confirm each has one accessible name.

### 3.2.6 Consistent Help

1. Set the rotor to Links or Landmarks.
2. Repeat on several pages in the same set.
3. Expected: help mechanisms appear in the same relative order.

### 1.3.5 Identify Input Purpose / 3.3.2 Labels or Instructions / 3.3.7 Redundant Entry

1. Set the rotor to Form Controls and swipe through fields.
2. Expected: each field announces its label. Later steps announce reused values unless an exception applies.
3. Confirm the visible label still announces. Autofill is not proof of 1.3.5.

### 2.5.3 Label in Name

1. Set the rotor to Buttons or Links, or swipe to each control.
2. Expected: the announced name includes the visible words on the control.

### 3.3.1 Error Identification / 3.3.3 Error Suggestion

1. Submit the form with missing and invalid values.
2. Read any error summary, then move to each invalid field.
3. Expected: VoiceOver announces the field and the error text, including a correction when one is known.

### 3.3.8 Accessible Authentication (Minimum)

1. Select the password or one-time-code field and double-tap to edit.
2. Paste from the edit menu, or use a hardware keyboard paste command if one is attached.
3. Expected: the field label is announced and paste is accepted.

### 3.3.4 Error Prevention (Legal, Financial, Data)

1. Complete a payment, booking, or delete flow.
2. Expected: VoiceOver announces a review step, change links, or a confirmation control before the action is final.

### 4.1.2 Name, Role, Value / 4.1.3 Status Messages

1. Swipe to each custom widget and double-tap to operate it.
2. Trigger a search, save, or cart update that does not move focus.
3. Expected: name, role, and state are announced. Status messages are spoken without moving the VoiceOver cursor.

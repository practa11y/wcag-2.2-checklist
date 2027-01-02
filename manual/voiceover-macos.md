# VoiceOver on macOS verification checklist

Use VoiceOver with Safari. VO means the VoiceOver modifier: Control+Option, or Caps Lock if that option is enabled.

Commands below are from Apple’s VoiceOver guides:

- [General commands](https://support.apple.com/guide/voiceover/general-commands-cpvokys01/mac)
- [Navigation commands](https://support.apple.com/guide/voiceover/navigation-commands-cpvokys04/mac)
- [Interaction commands](https://support.apple.com/guide/voiceover/web-commands-cpvokys07/mac)
- [Rotor](https://support.apple.com/guide/voiceover/voiceover-rotor-mchlp2719/mac)

Turn VoiceOver on or off with Command-F5. On a Mac with Touch ID, you can also hold Command and quickly press Touch ID three times.

## Key commands

| Task | Command |
| --- | --- |
| Move the VoiceOver cursor right / left | VO-Right Arrow / VO-Left Arrow |
| Open the VoiceOver rotor | VO-U |
| Change rotor lists | Left Arrow or Right Arrow while the rotor is open |
| Move through the current rotor list | Up Arrow or Down Arrow |
| Jump using the rotor without opening the menu | VO-Command-Left or Right Arrow to choose a list, then VO-Command-Up or Down Arrow |
| Start interacting with an item | VO-Shift-Down Arrow |
| Stop interacting with an item | VO-Shift-Up Arrow |
| Perform the default action | VO-Space bar |
| Find text | VO-F |
| Read the help tag | VO-Shift-H |

## Checks mapped to WCAG 2.2

### 1.3.1 Info and Relationships / 2.4.6 Headings and Labels

1. Press VO-U, choose Headings, and move through the list.
2. Expected: each heading is announced with its level.

### 2.1.1 Keyboard / 2.4.3 Focus Order / 2.4.7 Focus Visible

1. Press Tab and Shift+Tab.
2. Expected: VoiceOver announces the focused control, and a visible indicator is present.

### 2.4.11 Focus Not Obscured (Minimum)

1. Keep sticky chrome visible.
2. Tab to controls near the top and bottom of the viewport.
3. Expected: the announced control is at least partly visible.

### 2.4.13 Focus Appearance

1. Tab through controls and confirm a visible indicator.
2. VoiceOver does not measure indicator size or contrast.

### 2.5.7 Dragging Movements

1. Use VO-Right Arrow or Tab to reach Move up, Move down, or increment buttons.
2. Activate with VO-Space bar, Enter, or Space.
3. Expected: VoiceOver announces the control name and any status change.

### 2.5.8 Target Size (Minimum)

1. Measure targets separately.
2. Confirm VoiceOver announces one control for each expanded hit area.

### 3.2.6 Consistent Help

1. Open the rotor and choose Landmarks or Links.
2. Repeat on several pages in the same set.
3. Expected: help mechanisms are found in the same relative order.

### 1.3.5 Identify Input Purpose / 3.3.2 Labels or Instructions / 3.3.7 Redundant Entry

1. Open the rotor and choose Form Controls.
2. Expected: each field announces its label. Later steps announce reused values unless an exception applies.
3. Confirm the visible label still announces. Autofill is not proof of 1.3.5.

### 2.5.3 Label in Name

1. Open the rotor and choose Buttons or Links, or Tab to each control.
2. Expected: the announced name includes the visible words on the control.

### 3.3.1 Error Identification / 3.3.3 Error Suggestion

1. Submit the form with missing and invalid values.
2. Read any error summary, then move to each invalid field.
3. Expected: VoiceOver announces the field and the error text, including a correction when one is known.

### 3.3.8 Accessible Authentication (Minimum)

1. Move to the password and one-time-code fields.
2. Paste with Command-V.
3. Expected: the field label is announced and paste is accepted.

### 3.3.4 Error Prevention (Legal, Financial, Data)

1. Complete a payment, booking, or delete flow.
2. Expected: VoiceOver announces a review step, change links, or a confirmation control before the action is final.

### 4.1.2 Name, Role, Value / 4.1.3 Status Messages

1. Interact with custom widgets using VO-Shift-Down Arrow where needed.
2. Trigger a search, save, or cart update that does not move focus.
3. Expected: name, role, and state are announced. Status messages are spoken without moving focus.

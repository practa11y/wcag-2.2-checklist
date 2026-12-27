# Screen reader verification checklists

Maintained by **PRACTA11Y LTD**. These checklists support manual verification after the automated recipes in [`recipes/`](../recipes/). Automated helpers cannot prove WCAG conformance.

Use one checklist per assistive technology. Record the browser, assistive technology version, and any announcement that did not match the expected result.

| Assistive technology | Platform | Checklist |
| --- | --- | --- |
| NVDA | Windows | [nvda.md](./nvda.md) |
| JAWS | Windows | [jaws.md](./jaws.md) |
| VoiceOver | macOS | [voiceover-macos.md](./voiceover-macos.md) |
| VoiceOver | iOS / iPadOS | [voiceover-ios.md](./voiceover-ios.md) |
| TalkBack | Android | [talkback.md](./talkback.md) |

## How to use these checklists

1. Run the matching automated recipe where one exists.
2. Complete the keyboard pass for the same page.
3. Repeat the mapped steps with the screen reader.
4. Confirm the announced name, role, state, and value match the control you can see or operate.

Key commands are taken from vendor documentation:

- [NVDA 2026.3 Commands Quick Reference](https://api.nvaccess.org/documentation/en/keyCommands.html)
- [JAWS Hotkeys, Freedom Scientific](https://www.freedomscientific.com/training/jaws/hotkeys/)
- [VoiceOver commands on Mac](https://support.apple.com/guide/voiceover/general-commands-cpvokys01/mac)
- [VoiceOver gestures on iPhone](https://support.apple.com/guide/iphone/use-voiceover-gestures-iph3e2e2281/ios)
- [TalkBack gestures](https://support.google.com/accessibility/android/answer/6151827?hl=en)

If a command differs on your version, follow the vendor documentation for that version. Do not invent substitute shortcuts.

## Related engineering guides

The deep-dive guides remain the engineering source for each new WCAG 2.2 criterion:

- [2.4.11 Focus Not Obscured](../guides/2.4.11-focus-not-obscured-minimum.md)
- [2.4.13 Focus Appearance](../guides/2.4.13-focus-appearance.md)
- [2.5.7 Dragging Movements](../guides/2.5.7-dragging-movements.md)
- [2.5.8 Target Size (Minimum)](../guides/2.5.8-target-size-minimum.md)
- [3.2.6 Consistent Help](../guides/3.2.6-consistent-help.md)
- [3.3.7 Redundant Entry](../guides/3.3.7-redundant-entry.md)
- [3.3.8 Accessible Authentication](../guides/3.3.8-accessible-authentication.md)

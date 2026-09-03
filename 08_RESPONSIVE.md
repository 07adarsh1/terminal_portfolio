# ADARSH / TERMINAL — Responsive Specification

**Version:** 1.0

## 1. Philosophy
The portfolio is not a desktop website shrunk for mobile.
It is one terminal experience adapting to different screen sizes and input methods.

## 2. Breakpoints
- xs: <480px
- sm: 480px+
- md: 768px+
- lg: 1024px+
- xl: 1280px+
- 2xl: 1536px+

## 3. Desktop
Target: 1024px+
- centered terminal
- max-width approximately 1200–1400px
- generous padding
- rich information density
- optional two-column project details

## 4. Tablet
768–1023px:
- single-column-first
- compact header
- reduced padding
- stacked project details where necessary

## 5. Mobile
<768px:
- terminal-first
- 12–16px page padding
- 14–15px terminal text
- compact prompt
- touch-friendly controls
- stacked project content
- simplified ASCII
- sticky/easy-to-reach input

## 6. Dynamic Viewport
Use `100dvh` where appropriate.

Support safe areas:
`env(safe-area-inset-top)`
`env(safe-area-inset-bottom)`

## 7. Mobile Prompt
Desktop:
`adarsh@portfolio:~$`

Mobile may use:
`$`

## 8. Long Input
Prefer a single-line input with internal horizontal scrolling.
Never clip typed text.

## 9. Mobile Keyboard
When the virtual keyboard opens:
- keep input visible
- preserve output
- avoid unnecessary viewport jumps
- keep terminal usable

## 10. Autocomplete
Mobile:
- 3–5 suggestions
- compact rows
- minimum approximately 44px touch target
- no giant overlay

## 11. Command Palette
Desktop: centered 560–720px palette.
Mobile: nearly full-width palette with safe-area padding.

## 12. Project Details
Desktop can use columns.
Mobile stacks:
overview
capabilities
stack
metrics
actions

## 13. Buttons
Interactive controls should have approximately 44×44px minimum touch area.

## 14. Navigation
Do not replace terminal with a conventional fixed navbar.
Quick commands are secondary assistance.

## 15. Small Phones
At 320–390px:
- simplify prompt
- hide decorative ASCII
- reduce secondary metadata
- wrap actions
- limit suggestions

## 16. Horizontal Overflow
No accidental page-level horizontal scrolling.

Test:
320, 360, 375, 390, 412, 768, 1024, 1280, 1440px.

## 17. Zoom
Never disable browser zoom.
Test up to 200%.

## 18. Mobile Performance
Prioritize:
- input responsiveness
- small JS payload
- optimized images
- minimal animation
- no unnecessary external requests

## 19. Responsive State
Use the same:
- command engine
- data
- terminal state

Only presentation/interaction behavior should adapt.

## 20. Accessibility
Hover must never be required.
Touch and keyboard must provide equivalent functionality.

## 21. Acceptance
- no horizontal overflow
- keyboard does not hide input
- long commands remain usable
- autocomplete works on touch
- command palette works
- project details stack
- 320px remains usable
- desktop remains spacious
- tablet remains uncluttered

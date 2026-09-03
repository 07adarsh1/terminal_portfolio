# ADARSH / TERMINAL — Animation System

**Version:** 1.0

## 1. Philosophy
Motion should make the terminal feel responsive, not make the portfolio feel animated.

Priorities:
- feedback
- hierarchy
- navigation
- state
- personality

Avoid motion for decoration alone.

## 2. Motion Levels
- micro interactions: 100–200ms
- component transitions: 200–350ms
- terminal state transitions: 300–500ms
- boot sequence: 800–2000ms

## 3. Easing
Default:
`cubic-bezier(0.22, 1, 0.36, 1)`

Micro interactions may use standard ease.

## 4. Motion Distance
- micro: 1–4px
- component: 4–12px
- major: 8–24px

## 5. Boot
Target approximately 1–2 seconds.

Example:
```text
Initializing ADARSH SYSTEM...

Loading profile............. OK
Loading projects........... OK
Loading skills............. OK
Loading experience......... OK

SYSTEM ONLINE
```

Allow skip.
Do not replay boot on internal navigation.

## 6. Command Execution
Submitted commands should appear immediately.
Use only a tiny fade/translate:
- opacity 0→1
- translateY 2px→0
- 100–180ms

## 7. Output
Reveal sections/blocks rather than every character.
Do not use a typewriter effect for normal responses.

## 8. Cursor
Block cursor `█`.
Subtle 500–700ms blink.
Static under reduced motion.

## 9. Autocomplete
100–150ms.
Use tiny opacity/scale transition.
Keyboard selection should feel immediate.

## 10. Command Palette
Open 180–250ms:
- backdrop fade
- palette opacity
- scale .98→1
- translateY 4px→0

Close faster: 120–180ms.

## 11. Projects
Project lists may use 30–50ms stagger.
Limit total stagger to roughly 300ms.

Project detail:
250–400ms entrance.
Use 8–16px movement.

## 12. Links / Buttons
Hover:
120–180ms.
Optional translateY -1px.
Press:
1→.98→1 over 100–140ms.

## 13. Status
Online indicator may use a low-amplitude 2–3 second opacity pulse.

## 14. Loading
Only animate real asynchronous work.
Never fake delays.

## 15. Errors
Fast fade/translate.
No shake or flashing.

## 16. GitHub
Use minimal:
`connecting → success/error`
Do not animate long fake loading sequences.

## 17. Easter Eggs
May use slightly more playful motion.
Glitch is allowed only for optional Easter eggs and must respect reduced motion.

## 18. Background
No continuous background animation by default.

## 19. Reduced Motion
For `prefers-reduced-motion: reduce`:
- skip boot
- disable blinking
- disable stagger
- disable decorative movement
- disable count-up
- disable glitch
- show state changes immediately

## 20. Performance
Prefer `transform` and `opacity`.
Avoid continuous:
- large blur
- filter animation
- box-shadow animation
- layout property animation

## 21. Interruptibility
Animations must not block typing.
Newest user interaction takes priority.
Do not queue unnecessary transitions.

## 22. Mobile
Use simpler motion:
- shorter duration
- smaller movement
- less blur
- no decorative motion

## 23. Motion Tokens
Recommended:
```text
--duration-micro: 120ms
--duration-fast: 180ms
--duration-normal: 280ms
--duration-slow: 400ms
```

## 24. Reusable Variants
Create:
- fadeIn
- fadeUp
- fadeScale
- panelEnter
- panelExit
- staggerContainer
- staggerItem

## 25. Acceptance
- boot works and is skippable
- output is subtle
- autocomplete is fast
- palette transitions work
- project transitions work
- reduced motion works
- no layout shifts
- no forced delays
- input remains responsive

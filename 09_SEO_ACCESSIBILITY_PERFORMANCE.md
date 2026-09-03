# ADARSH / TERMINAL — SEO, Accessibility & Performance

**Version:** 1.0

## 1. Objectives
Make the portfolio:
- discoverable
- accessible
- fast
- reliable
- secure

The terminal is the visual layer; semantic web content is the engineering layer.

## 2. SEO Title
Recommended:
`Adarsh Singh — Software Engineering, Web & AI`

## 3. Meta Description
`Adarsh Singh is a Computer Science Engineering student focused on software engineering, full-stack development, AI-powered applications, backend systems, and DSA.`

## 4. Metadata
Configure:
- title
- description
- canonical URL
- Open Graph
- Twitter/X card
- favicon
- theme color

## 5. Open Graph
Required:
- og:title
- og:description
- og:type
- og:url
- og:image

Recommended social image:
1200×630.

## 6. Semantic HTML
Use:
`header`, `main`, `section`, `article`, `nav`, `footer`.

Do not build the entire site from divs.

## 7. Terminal Accessibility
Use a real input and semantic output.
Potential output semantics:
`role="log"` and `aria-live="polite"` where appropriate.

## 8. Keyboard
Support:
- Enter
- ArrowUp
- ArrowDown
- Tab
- Escape
- Ctrl/Cmd + K

## 9. Focus
- visible focus
- logical focus order
- focus palette input on open
- restore focus on close

Avoid positive tabindex.

## 10. Screen Readers
Important controls need meaningful accessible names.
Decorative ASCII can use `aria-hidden="true"`.

## 11. Color
Do not use color as the sole state indicator.
Use symbols/text alongside colors.

## 12. Reduced Motion
Respect `prefers-reduced-motion: reduce`.

## 13. Zoom
Do not disable zoom.
Test 100–200%.

## 14. Performance Targets
Target:
- LCP ≤ 2.5s
- INP ≤ 200ms
- CLS ≤ 0.1

## 15. Rendering
Use server rendering/static content where practical.
Use client components only for interactivity.

## 16. Images
Use optimized images and reserve dimensions/aspect ratios.

## 17. Fonts
Use optimized JetBrains Mono and Inter with only necessary weights.

## 18. JavaScript
Keep initial client JS low.
Lazy-load non-essential features when justified.

## 19. GitHub
GitHub API must never block initial render.
Use:
`static → live → cache/fallback`
or equivalent resilient strategy.

## 20. Security
Never:
- execute shell input
- expose secrets
- trust arbitrary HTML
- inject unsanitized external content

## 21. External Links
When opening new tabs:
`rel="noopener noreferrer"`

## 22. Content Security
Review a restrictive CSP appropriate for the deployed application.

## 23. Third-Party Scripts
Keep near zero unless justified.

## 24. SEO Routes
Potential public routes:
- `/`
- `/projects`
- `/projects/skillsnap`
- `/projects/velora`
- `/projects/soulnest`

Only include routes that actually exist.

## 25. Sitemap / Robots
Create:
- `sitemap.xml`
- `robots.txt`

Allow indexing of public content.

## 26. Structured Data
Consider accurate:
- Person
- WebSite
- SoftwareApplication / CreativeWork

Never fabricate ratings, reviews, employment, or other unsupported properties.

## 27. Accessibility Checklist
- keyboard accessible
- visible focus
- screen-reader-friendly input/output
- meaningful links
- touch targets
- reduced motion
- zoom
- strong contrast

## 28. Performance Checklist
- optimized images
- optimized fonts
- small client bundle
- no unnecessary API requests
- GPU-friendly animation
- no major layout shifts
- mobile tested

## 29. Security Checklist
- no shell execution
- no secrets
- safe rendering
- sanitized remote content
- dependencies audited
- CSP reviewed

## 30. Targets
Aim for:
- Lighthouse Performance 90+
- Accessibility 95+
- Best Practices 95+
- SEO 95+

## 31. Definition of Done
Search engines understand the portfolio, core interactions work without a mouse, reduced motion works, the site is fast, external failures are graceful, and no security-sensitive behavior is exposed.

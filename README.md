<p align="center">
  <img src="static/noodles-logo.svg" alt="Noodles logo" width="520">
</p>

<p align="center">
  <strong>Untangle your AI stack.</strong>
</p>

# Noodles - Frontend Showcase

Noodles is a product concept for simplifying how applications work with multiple AI model providers. The interface presents one clear gateway experience for routing requests, applying protection controls, monitoring usage, understanding failures, and comparing providers.

This repository is a public showcase of the Noodles website and product-design work. It demonstrates the user experience and visual language without publishing the private gateway implementation.

## Website experience

The site is organized as an interactive horizontal product story:

- **Home** - introduces the Noodles brand and the "Untangle your AI stack" concept.
- **Platform** - visualizes how one application request can pass through a protected gateway to different AI providers.
- **Runtime Agent** - presents an assistant that observes signals and explains latency, cost, fallback, and rate-limit events.
- **Observability** - shows a dashboard concept for requests, tokens, costs, errors, providers, and live activity.
- **Roadmap** - presents possible future capabilities and provider support.
- **Get Started** - demonstrates the proposed onboarding and integration flow.

## Frontend highlights

- Responsive HTML and CSS interface
- Animated SVG branding and noodle-path illustrations
- Animated hero steam and image-based mascot motion
- Horizontal slide navigation with keyboard and button controls
- Dashboard cards, request flows, tables, and provider visualizations
- Original Noodles artwork, mascots, and product illustrations
- Reduced-motion accessibility support

## Public repository scope

Included:

- Landing-page and privacy-page HTML
- CSS design system, responsive layouts, and animations
- Client-side slideshow and interaction scripts
- Public SVG and image assets used by the website

Not included:

- Gateway algorithms or provider integrations
- Routing, fallback, retry, or rate-limiting implementation
- Python server or private APIs
- Analytics database or administration dashboard
- API keys, environment files, tests, telemetry, or local databases

## Run locally

Open `index.html` directly, or serve the directory with a static web server:

```bash
python -m http.server 8080
```

Then open `http://127.0.0.1:8080`.

The visual website, navigation, and animations work as a static site. Persistent roadmap voting, server analytics, and private administration features require the intentionally excluded backend.

## GitHub Pages

The repository is ready for GitHub Pages deployment from the root of the `main` branch.

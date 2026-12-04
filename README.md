A responsive, single-page website for the **Mechatronics and Robotics Society of the Philippines — University of Caloocan City (MRSP-UCC)**.

The site introduces the organization, its vision and mission, areas of activity, membership process, team, projects, events, merchandise, and social channels. It is built with plain HTML, CSS, and JavaScript, so it can be hosted without a build system or framework.

## Features

- Responsive desktop and mobile navigation
- Hash-based page routing, including Home, Projects, Team, Events, Merchandise, and Roadmap
- Accessible FAQ accordions with keyboard support
- Seasonal Christmas decoration activated automatically in December and early January
- Optional manual seasonal control through the `season` URL parameter
- Reduced-motion support
- Membership application area ready for an external application link
- Placeholder sections for projects, officers, events, and merchandise
- Facebook, Instagram, and email links

## Pages

The navigation uses hash routes:

| Route | Section |
| --- | --- |
| `#home` | Organization overview, vision, mission, and activities |
| `#projects` | Member project listings |
| `#team` | Officer profiles |
| `#events` | Organization events |
| `#merchandise` | Official organization gear |
| `#roadmap` | Organization or membership roadmap |
| `#join` | Eligibility, admission process, and FAQs |

## Getting Started

No dependencies or installation steps are required.

1. Clone or download this repository.
2. Open `index.html` directly in a browser, or serve the project through a local static server.

For a local server, run one of the following commands from the project directory:

```bash
# Python 3
python -m http.server 8000
```

```bash
# Node.js with npx
npx serve .
```

Then visit `http://localhost:8000`.

## Project Structure

```text
.
├── index.html          # Page markup and content
├── styles.css          # Layout, components, themes, and responsive styles
├── script.js           # Routing, navigation, application links, and FAQ behavior
├── mark.png            # Organization mark
├── santa_sleigh.svg    # Seasonal illustration
├── favicon-32.png      # 32px favicon
├── favicon-48.png      # 48px favicon
└── favicon-64.png      # 64px favicon
```

## Customization

### Membership application link

Set the online application URL in `script.js`:

```js
var LINKS = { apply: "https://example.com/application" };
```

When `apply` is empty, the application button remains inactive.

### Page content

Main page content is defined directly in `index.html`. Replace the placeholder project names, officer names, event details, and merchandise entries with official organization information.

### Social links

The Facebook, Instagram, and email links are in the footer of `index.html`. Update them when the official accounts or email address change.

### Seasonal decoration

The seasonal theme is enabled automatically from December 1 through January 6. It can also be controlled by a query parameter:

- `?season=christmas` enables the seasonal theme.
- `?season=off` disables it.

For example:

```text
https://your-domain.example/?season=christmas#home
```

## Deployment

Because the site is fully static, it can be deployed to GitHub Pages, Netlify, Vercel, Cloudflare Pages, or any web server.

To use GitHub Pages, place the repository files in the repository root or a configured publishing branch/folder, enable GitHub Pages in the repository settings, and select the appropriate source.

## Accessibility

- Semantic HTML elements are used for navigation, main content, and footer information.
- Interactive controls include visible focus styles and appropriate ARIA attributes.
- The FAQ section uses native `<details>` and `<summary>` elements.
- `prefers-reduced-motion` is respected for animations and transitions.

## License

No license has been specified for this project. Add a license file if the repository is intended for reuse or redistribution.

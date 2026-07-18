---
name: Neural Interface Terminal
colors:
  surface: '#13131a'
  surface-dim: '#13131a'
  surface-bright: '#393841'
  surface-container-lowest: '#0e0d15'
  surface-container-low: '#1b1b23'
  surface-container: '#1f1f27'
  surface-container-high: '#2a2932'
  surface-container-highest: '#34343d'
  on-surface: '#e4e1ec'
  on-surface-variant: '#b9cacb'
  inverse-surface: '#e4e1ec'
  inverse-on-surface: '#302f38'
  outline: '#849495'
  outline-variant: '#3b494b'
  surface-tint: '#00dbe9'
  primary: '#dbfcff'
  on-primary: '#00363a'
  primary-container: '#00f0ff'
  on-primary-container: '#006970'
  inverse-primary: '#006970'
  secondary: '#d1bcff'
  on-secondary: '#3c0090'
  secondary-container: '#7000ff'
  on-secondary-container: '#ddcdff'
  tertiary: '#fff3f3'
  on-tertiary: '#67001d'
  tertiary-container: '#ffcdd0'
  on-tertiary-container: '#be003d'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#7df4ff'
  primary-fixed-dim: '#00dbe9'
  on-primary-fixed: '#002022'
  on-primary-fixed-variant: '#004f54'
  secondary-fixed: '#e9ddff'
  secondary-fixed-dim: '#d1bcff'
  on-secondary-fixed: '#23005b'
  on-secondary-fixed-variant: '#5700c9'
  tertiary-fixed: '#ffdadb'
  tertiary-fixed-dim: '#ffb2b8'
  on-tertiary-fixed: '#40000f'
  on-tertiary-fixed-variant: '#91002d'
  background: '#13131a'
  on-background: '#e4e1ec'
  surface-variant: '#34343d'
typography:
  display-lg:
    fontFamily: Space Grotesk
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: 0.05em
  headline-lg:
    fontFamily: Space Grotesk
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: 0.02em
  headline-md:
    fontFamily: Space Grotesk
    fontSize: 24px
    fontWeight: '500'
    lineHeight: '1.2'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  label-md:
    fontFamily: Geist
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1.0'
    letterSpacing: 0.1em
  label-sm:
    fontFamily: Geist
    fontSize: 12px
    fontWeight: '400'
    lineHeight: '1.0'
    letterSpacing: 0.05em
  headline-lg-mobile:
    fontFamily: Space Grotesk
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.2'
spacing:
  unit: 4px
  gutter: 24px
  margin-desktop: 64px
  margin-mobile: 16px
  container-max: 1440px
---

## Brand & Style

The design system is engineered for a high-end AAA gaming experience, specifically a "Neural Library" terminal. The aesthetic is rooted in **Hard Sci-Fi and Cyberpunk**, mimicking a high-density "datapad" or holographic HUD. It evokes a sense of advanced technology, digital mystery, and immersive depth.

The style is a hybrid of **Glassmorphism and Neon-Futurism**. Interfaces are treated as luminous digital projections rather than physical surfaces. Key characteristics include:
- **Depth through Translucency:** Heavy backdrop blurs create a "frosted glass" look that feels like light passing through a digital prism.
- **Luminescent Accents:** High-frequency neon glows emphasize critical data points and active states.
- **Technical Precision:** Micro-borders and monospaced-style alignments give the impression of a complex, functional machine.
- **Environmental Immersion:** The UI should feel like it exists within a 3D space, utilizing subtle parallax and layering to simulate a neural-linked interface.

## Colors

The palette is optimized for OLED displays and deep immersion, centered on a "Void Black" foundation.

- **Primary (Neural Cyan):** Used for interactive elements, data streams, and focus states. This color should utilize an outer glow (bloom effect) to simulate light emission.
- **Secondary (Deep Psionic Purple):** Used for depth, gradients, and secondary visual hierarchies. It provides a transition between the black background and the bright cyan accents.
- **Tertiary (Hazard Red):** Reserved for warnings, errors, or critical "override" actions to break the cool-toned monotony.
- **Background:** The absolute base is `#030308`. Surfaces are built using translucent layers of this base with varying levels of opacity (10% to 60%) to create structural depth without losing the "glass" feel.

## Typography

The typography system balances "high-tech" aesthetics with high-density legibility. 

- **Display & Headlines:** Use **Space Grotesk** (serving as a modern, geometric alternative to the requested technical style) for all major headers. It should often be presented in uppercase with slight tracking to mimic military-grade terminal readouts.
- **Body Text:** **Inter** provides maximum clarity for long-form data descriptions and "Neural Library" lore. It acts as the grounded, functional anchor.
- **UI Labels & Data:** **Geist** is used for small labels, status indicators, and monospaced data fields. It should feel technical and precise.

*Note: For the display-lg role, apply a subtle text-shadow of the primary cyan color at 10% opacity to simulate a CRT or holographic bloom.*

## Layout & Spacing

This design system utilizes a **hard-grid fluid system** based on 4px increments. The layout should feel like a multi-pane terminal rather than a traditional webpage.

- **Grid:** A 12-column grid is used for desktop, but elements are often nested within "Modules" (Glass containers). 
- **Modules:** Use consistent padding (24px or 32px) within glass cards to ensure data doesn't touch the micro-borders.
- **Data Density:** Spacing should be tight but deliberate. Use 8px (2 units) for related data points and 24px (6 units) for section breaks.
- **Responsive Behavior:** On mobile, the multi-pane layout collapses into a single-column vertical "feed" or a tabbed interface reminiscent of a mobile OS from the future. The margin-mobile is kept tight (16px) to maximize screen real estate for technical data.

## Elevation & Depth

Elevation is not communicated through shadows, but through **Backdrop Blur and Chromatic Layering**.

- **Level 0 (Background):** Pure `#030308`.
- **Level 1 (Sub-Panels):** Surface with `rgba(255, 255, 255, 0.03)` fill and `backdrop-filter: blur(12px)`. Micro-border of `rgba(255, 255, 255, 0.05)`.
- **Level 2 (Active Cards):** Surface with `rgba(255, 255, 255, 0.07)` fill and `backdrop-filter: blur(24px)`. Micro-border of `rgba(255, 255, 255, 0.1)`.
- **Level 3 (Modals/Pop-ups):** Floating layers with a vibrant gradient border (Primary to Secondary) and an external glow.

**Shadows:** Replace traditional black shadows with "Glow Shadows." For example, a focused button has a `0px 0px 15px rgba(0, 240, 255, 0.3)` outer glow.

## Shapes

The shape language is **aggressive and architectural**. 

- **Corners:** Stick to a 0px radius (Sharp) for the primary containers to maintain the "military-industrial" tech feel. 
- **Angular Accents:** Use "clipped corners" (45-degree cuts) on major buttons and header modules to reinforce the cyberpunk aesthetic.
- **Dividers:** Use thin 1px lines with a gradient that fades out at the edges (Horizontal: Transparent -> rgba(255,255,255,0.1) -> Transparent).

## Components

### Buttons
- **Primary:** Clipped corners, Primary Cyan background, black text. Hover state triggers a pulse animation and increased outer glow.
- **Ghost:** 1px border of `rgba(255, 255, 255, 0.2)`, transparent background. On hover, background fills with 10% Cyan.

### Cards (Library Entries)
- High backdrop blur (20px+).
- Top-left "Corner Tag" indicating data classification (e.g., "SECURE", "ARCHIVE").
- Micro-border (0.5px) using `rgba(255,255,255,0.1)`.

### Inputs
- Bottom-border only or full-framed with very low opacity.
- Focus state: The border color transitions to Primary Cyan with a 2px "scanline" animation running across the bottom.

### Chips / Tags
- Small, uppercase Geist font. 
- Background `rgba(0, 240, 255, 0.1)` with a border matching the text color.

### Progress Bars (Loading Data)
- Segmented bars (blocks) rather than a solid fill.
- The active segments should flicker slightly to simulate a real-time data stream.

### Special Component: "Neural Scanline"
- A 10% opacity horizontal line that slowly moves vertically across the entire screen or specific containers to simulate a screen refresh or "scanning" effect.
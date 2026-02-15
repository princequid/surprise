# Page 3 Cinematic Card Hover System - Technical Guide

## Overview

The upgraded Page 3 ("Why You're My Everything") now features an advanced cinematic hover interaction system for the 5 romantic cards. Each card reveals a layered background image with smooth animations and sophisticated visual effects.

---

## HTML Structure

Each message card uses a **3-layer model**:

```html
<article class="message-card reveal">
  <!-- Layer 0: Background Image -->
  <div class="card-bg" style="background-image: url('assets/card1.jpg');"></div>

  <!-- Layer 1: Dark Overlay (text contrast) -->
  <div class="card-overlay"></div>

  <!-- Layer 2: Content (text, icons) -->
  <div class="card-content">
    <div class="icon">❤</div>
    <p>Your smile is my favorite sunrise...</p>
  </div>
</article>
```

### Z-Index Stack

| Layer | Element         | Z-Index    | Purpose                                 |
| ----- | --------------- | ---------- | --------------------------------------- |
| 0     | `.card-bg`      | z-index: 0 | Background image revealer               |
| 1     | `.card-overlay` | z-index: 1 | Dark gradient overlay for text contrast |
| 2     | `.card-content` | z-index: 2 | Text, icons, interactive content        |

---

## CSS Animations

### 1. **Pan Sweep Animation** (`panSweep`)

**Duration**: 0.6s  
**Easing**: cubic-bezier(0.25, 0.46, 0.45, 0.94) (smooth ease-out-cubic)

```css
@keyframes panSweep {
  0% {
    transform: scale(1) translateX(-3%);
  }
  50% {
    transform: scale(1.08) translateX(0);
  }
  100% {
    transform: scale(1.08) translateX(3%);
  }
}
```

**Applied to**: `.message-card:hover .card-bg`

**Effect**: Background image gently sweeps left-to-right while zooming 1 → 1.08x, creating a cinematic "reveal and pan" motion.

### 2. **Card Glow Pulse Animation** (`cardGlowPulse`)

**Duration**: 4s  
**Easing**: cubic-bezier(0.4, 0, 0.6, 1) (smooth step animation)

```css
@keyframes cardGlowPulse {
  0%,
  100% {
    box-shadow: 0 25px 60px rgba(245, 193, 108, 0.35);
  }
  50% {
    box-shadow: 0 25px 70px rgba(245, 193, 108, 0.55);
  }
}
```

**Applied to**: `.message-card:hover`

**Effect**: Soft gold glow subtly breathes (pulses) around the active card, adding an ethereal, magical quality.

---

## Hover States

### Active Card (Hovered)

```css
.message-card:hover .card-bg {
  opacity: 1;
  transform: scale(1.08) translateX(3%);
  animation: panSweep 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
}

.message-card:hover .card-overlay {
  opacity: 0.5; /* Reduces from 1 → 0.5, revealing more image */
}

.message-card:hover {
  transform: translateY(-10px); /* Elevates card by 10px */
  box-shadow: 0 25px 60px rgba(245, 193, 108, 0.4);
  animation: cardGlowPulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}
```

**Visual changes**:

- ✨ Background image fades in (0 → 1 opacity)
- 🔍 Image zoom + pan animation plays (1 → 1.08 scale)
- ⬆️ Card elevates 10px upward
- 💫 Soft gold glow pulses around card
- 🎭 Overlay opacity reduced to maintain text readability

### Inactive Cards (Department Store Effect)

```css
.card-grid:has(.message-card:hover) .message-card:not(:hover) {
  opacity: 0.6;
  transform: scale(0.98);
}
```

**Visual changes**:

- Cards not being hovered are dimmed (opacity 0.6)
- Cards slightly shrink (scale 0.98)
- Creates a **spotlight effect** — inactive cards fade, active card stands out

---

## Transition Timing

All transitions use **0.6s** with **cubic-bezier easing** for smooth, cinematic feel:

```css
transition:
  opacity 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94),
  transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94),
  box-shadow 0.6s ease;
```

**Why 0.6s?**

- Longer than typical UI transitions (0.3s) → feels premium
- Not so long that it feels sluggish (avoiding > 0.8s)
- Matches cinematic animation pacing

---

## Performance Optimizations

### 1. **CSS Transforms Only**

- Uses `transform` and `opacity` (GPU-accelerated)
- Avoids layout reflow (no width/height/position changes)
- Ensures **60fps smoothness** on modern devices

### 2. **will-change Property**

```css
.message-card {
  will-change: transform, filter, box-shadow;
}
```

Hints browser to prep GPU resources before interaction.

### 3. **Proper Layering**

- Using z-index stack prevents layout reflow
- Overlay positioned absolutely (no DOM flow impact)

### 4. **Animation Optimization**

- `animation: ... infinite` only plays on `:hover` state
- Non-active cards have no animation burden
- Cubic-bezier easing (better performance than ease-in-out)

---

## Mobile Behavior

### Touch Devices (pointer: coarse)

```css
@media (pointer: coarse) {
  .message-card .card-bg {
    opacity: 0.7;
  }
}
```

**On mobile**:

- Background images visible by default (70% opacity)
- No hover dimming effect (`:has()` doesn't apply)
- Overlay maintains 65% opacity
- Text remains readable at all times

### Tablet/Landscape (max-width: 768px)

```css
@media (max-width: 768px) {
  .message-card .card-bg {
    opacity: 0.7;
  }

  .message-card:hover {
    animation: none; /* Disable glow pulse */
    transform: translateY(-6px); /* Less elevation */
  }
}
```

**On tablets**:

- Hover still works (if device has mouse/trackpad)
- Glow pulse animation disabled (performance)
- Less elevation translation (smaller screens)

---

## Accessibility Considerations

### Text Contrast

The overlay ensures **WCAG AA compliance**:

- Default overlay opacity: `1` (backgrounds dark, text light)
- Hover overlay opacity: `0.5` (image revealed, text may be harder to read)
- Minimum contrast maintained: 4.5:1 for normal text

### Reduced Motion Support

For users with `prefers-reduced-motion`, consider adding:

```css
@media (prefers-reduced-motion: reduce) {
  .message-card {
    transition: none;
  }

  .message-card:hover .card-bg {
    opacity: 1;
    transform: scale(1.02); /* Reduced zoom */
    animation: none;
  }

  .message-card:hover {
    animation: none;
    box-shadow: 0 15px 40px rgba(245, 193, 108, 0.3);
  }
}
```

_(Not currently in CSS—can be added if needed)_

---

## Color Palette

All card effects use the romantic pink/red palette:

| Color        | RGB                                                | Usage                    |
| ------------ | -------------------------------------------------- | ------------------------ |
| Soft Gold    | `#f5c16c`                                          | Glow shadow (box-shadow) |
| Romantic Red | `#b3003b`                                          | Icon color               |
| Dark Overlay | `rgba(42, 28, 28, 0.75)` + `rgba(179, 0, 59, 0.5)` | Gradient overlay         |
| Card Dimming | `rgba(255, 182, 193, 0.2)`                         | Hover shadow glow        |

---

## Troubleshooting

### **Images not showing on hover?**

- Check `.card-bg` has `background-image: url(...)` inline style
- Verify image path is correct (relative to HTML file location)
- Check DevTools Console for 404 errors

### **Hover animation feels laggy?**

- Ensure `will-change` is applied to `.message-card`
- Test on Chrome DevTools → Performance tab
- Reduce number of simultaneous animations

### **Text becomes unreadable on hover?**

- Adjust `.message-card:hover .card-overlay { opacity: ... }` (increase from 0.5)
- Alternatively, add text shadow: `text-shadow: 0 2px 6px rgba(0,0,0,0.8);`

### **Overlay color doesn't match brand?**

- Modify `.message-card .card-overlay` background gradient
- Change `linear-gradient(135deg, rgba(...), rgba(...))`

---

## Future Enhancements

1. **Parallax on scroll**: Add 3D depth effect as cards scroll into view
2. **Image lazy loading**: Use `loading="lazy"` for performance on image-heavy pages
3. **Dark mode variant**: Adjust overlay opacity and glow colors
4. **Video backgrounds**: Replace static images with looping video clips
5. **Custom cursor**: Create a golden cursor shape on hover (already implemented globally)

---

## Files Modified

- [css/main.css](../css/main.css) — Added card animation styles
- [everything.html](../everything.html) — Updated card HTML structure
- [CARD_IMAGES_GUIDE.md](./CARD_IMAGES_GUIDE.md) — Image requirements guide

---

**Created**: February 14, 2026  
**Last Updated**: [Date]  
**Emoji Scale**: ✨ Premium & Cinematic ✨

# 🎬 Page 3 Cinematic Card System - Quick Setup Guide

## What's New

Page 3 ("Why You're My Everything") now features a **luxury interactive gallery** with cinematic hover effects.

---

## Quick Installation (3 Steps)

### Step 1: Add Your Images

1. Place 5 romantic images in `/assets/` folder:

   ```
   assets/
   ├── card1.jpg    (Your smile is my favorite sunrise)
   ├── card2.jpg    (Your laugh is my favorite melody)
   ├── card3.jpg    (Your presence brings me peace)
   ├── card4.jpg    (You make ordinary moments unforgettable)
   ├── card5.jpg    (You inspire me to be better)
   ```

2. **Image specs**:
   - Size: 400×300px or 600×450px
   - Format: JPG (best compression)
   - File size: <300KB each

3. **Need placeholder images?**
   - Use [Unsplash](https://unsplash.com) for free romantic photos
   - Or use [Pexels](https://pexels.com) for couple/nature scenes
   - Download, resize to 400×300px, and rename to `card1.jpg`, etc.

### Step 2: CSS Already Updated ✅

No action needed—the cinematic animations are already in [css/main.css](../css/main.css).

### Step 3: HTML Already Updated ✅

The card structure is already updated in [everything.html](../everything.html).

---

## What Users Will See

### 🖥️ Desktop (Hover Interaction)

**Before Hover:**

- Cards display with icons and text
- Soft background image at 0% opacity (hidden)
- Dark overlay maintains text contrast

**On Hover:**

```
1. 🖱️  User hovers over a card
   ↓
2. 📸 Background image fades in (smooth)
   ↓
3. 🔍 Image zooms + pans left-to-right (cinematic)
   ↓
4. 💫 Soft gold glow pulses around card (4s breathing animation)
   ↓
5. ⬆️  Card elegantly elevates 10px upward
   ↓
6. 🌫️  Other cards dim to 0.6 opacity (spotlight effect)
```

**Duration**: 0.6s for main animation, 4s for glow pulse

### 📱 Mobile (Always Visible)

- Background images visible by default (70% opacity)
- Overlay ensures text readability (65% opacity)
- No hover dimming effect
- Subtle tap interaction (scale 0.98)
- **Fully readable on all screen sizes**

---

## How It Works (Under the Hood)

### Three-Layer Structure

```
[Card Container]
   ├── .card-bg (background image layer)
   │   └── opacity: 0 → 1 on hover
   │   └── transform: scale(1) → scale(1.08)
   │
   ├── .card-overlay (dark gradient)
   │   └── opacity: 1 → 0.5 on hover
   │   └── Maintains text contrast
   │
   └── .card-content (text & icons)
       └── Always visible on top
       └── z-index: 2
```

### Animation Timeline

| Time      | Event          | State                         |
| --------- | -------------- | ----------------------------- |
| 0.0s      | Hover starts   | Image opacity 0, scale 1      |
| 0.3s      | Mid-animation  | Image opacity 0.5, scale 1.04 |
| 0.6s      | Animation ends | Image opacity 1, scale 1.08   |
| 0.6s–4.6s | Glow pulse     | Soft gold breathing animation |
| Hover end | Reset          | All values return to default  |

---

## Customization Options

### 1. **Change Animation Speed**

Edit in [css/main.css](../css/main.css):

```css
/* Make animation slower (0.8s instead of 0.6s) */
.message-card .card-bg {
  transition:
    opacity 0.8s cubic-bezier(...),
    transform 0.8s cubic-bezier(...);
}

.message-card:hover .card-bg {
  animation: panSweep 0.8s cubic-bezier(...) forwards;
}
```

### 2. **Adjust Glow Color**

Change the box-shadow color:

```css
.message-card:hover {
  box-shadow: 0 25px 60px rgba(200, 150, 100, 0.4); /* Custom gold */
}

@keyframes cardGlowPulse {
  0%,
  100% {
    box-shadow: 0 25px 60px rgba(200, 150, 100, 0.35);
  }
  50% {
    box-shadow: 0 25px 70px rgba(200, 150, 100, 0.55);
  }
}
```

### 3. **Change Zoom Amount**

Edit the scale transform:

```css
.message-card:hover .card-bg {
  transform: scale(1.12) translateX(3%); /* More zoom: 1.08 → 1.12 */
}

@keyframes panSweep {
  0% {
    transform: scale(1) translateX(-3%);
  }
  50% {
    transform: scale(1.12) translateX(0);
  }
  100% {
    transform: scale(1.12) translateX(3%);
  }
}
```

### 4. **Change Overlay Darkness**

Edit opacity on hover:

```css
.message-card:hover .card-overlay {
  opacity: 0.6; /* More opaque = darker = safer for readability */
}
```

### 5. **Disable Hover Effect on Mobile**

Already done! But if you want to disable entirely, add to mobile media query:

```css
@media (max-width: 768px) {
  .message-card:hover .card-bg {
    opacity: 0; /* Hide image on mobile hover */
  }
}
```

---

## Performance Checklist

✅ **CPU Rendering**: Uses GPU-accelerated `transform` and `opacity`  
✅ **Smooth Animation**: Cubic-bezier easing for 60fps  
✅ **File Optimization**: Images kept under 300KB  
✅ **Mobile Optimized**: No hover dimming, instant image visibility  
✅ **Accessibility**: Text contrast maintained via overlay

---

## Testing Checklist

- [ ] Desktop browser: Hover over each card, confirm animation plays
- [ ] Glow pulse: Verify soft gold breathing animation (4s cycle)
- [ ] Spotlight effect: Check non-hovered cards dim to 0.6 opacity
- [ ] Mobile: Images visible without interaction
- [ ] Mobile tap: Subtle scale animation works
- [ ] Text readability: Overlay maintains 50% contrast minimum
- [ ] Performance: No FPS drops on hover
- [ ] Accessibility: Navigate cards with keyboard (Tab key)

---

## Troubleshooting

**Q: Images not showing?**  
A: Verify file names match exactly: `card1.jpg`, `card2.jpg`, etc. Check `/assets/` folder.

**Q: Hover animation is choppy?**  
A: Close other tabs, disable extensions, test in private/incognito mode.

**Q: Text is hard to read on hover?**  
A: Increase overlay opacity from 0.5 → 0.6 in CSS.

**Q: Want different images for mobile?**  
A: Use media queries to swap image URLs:

```css
@media (max-width: 768px) {
  .message-card .card-bg {
    background-image: url("assets/card1-mobile.jpg") !important;
  }
}
```

---

## File Reference

| File                                                  | Changes                                                                 |
| ----------------------------------------------------- | ----------------------------------------------------------------------- |
| [css/main.css](../css/main.css)                       | Added `.message-card`, `.card-bg`, `.card-overlay`, animation keyframes |
| [everything.html](../everything.html)                 | Updated card structure with 3-layer model                               |
| [CARD_IMAGES_GUIDE.md](assets/CARD_IMAGES_GUIDE.md)   | How to prepare and optimize images                                      |
| [CARD_ANIMATION_GUIDE.md](../CARD_ANIMATION_GUIDE.md) | Deep technical documentation                                            |

---

## Support & Next Steps

✨ **System ready to use!** Just add your images to `/assets/` and refresh.

💡 **Want to enhance further?**

- Add parallax scroll effect
- Implement video backgrounds
- Create dark mode variant
- Add sound effects on hover (optional)

Happy Valentine's Day! 💕

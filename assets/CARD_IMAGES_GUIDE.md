# Page 3 Card Images Guide

This file explains how to optimize and add images for the cinematic card hover system on Page 3 ("Why You're My Everything").

## Image Requirements

- **File names**: `card1.jpg`, `card2.jpg`, `card3.jpg`, `card4.jpg`, `card5.jpg`
- **Location**: Place all images in the `/assets/` folder
- **Dimensions**: 400px × 300px (minimum) or 600px × 450px (recommended)
- **File size**: Keep each under 300KB for optimal performance
- **Format**: JPG for best compression, PNG for lossless quality
- **Aspect ratio**: 4:3 or 16:10 (landscape preferred)

## Card Assignment

Each card corresponds to a romantic message:

1. **card1.jpg** → "Your smile is my favorite sunrise..."
2. **card2.jpg** → "Your laugh is my favorite melody..."
3. **card3.jpg** → "Your presence brings me peace..."
4. **card4.jpg** → "You make ordinary moments unforgettable..."
5. **card5.jpg** → "You inspire me to be better..."

## Image Suggestions

- **Sunset/sunrise scenes** (smile card)
- **Intimate moments** (laugh card)
- **Peaceful nature landscapes** (peace card)
- **Quiet beautiful moments** (silence card)
- **Growth/journey imagery** (inspiration card)

Or use personal photos:

- Romantic candid photos of you two
- Nature scenes from meaningful places
- Intimate moments captured
- Scenic backdrops from your journey together

## Optimization Tips

1. **Compress images** using tools like:
   - [TinyPNG/TinyJPG](https://tinypng.com)
   - [Squoosh](https://squoosh.app)
   - ImageMagick CLI

2. **Dimensions**: Use a tool like Adobe Photoshop, GIMP, or online editors to crop to 400×300 or 600×450

3. **Test performance**: Use Chrome DevTools (Lighthouse) to check page load times

## Desktop Hover Behavior (When implemented)

- Images fade in on hover (0 → 1 opacity)
- Subtle zoom + pan animation (1 → 1.08 scale)
- Soft gold glow aura (box-shadow)
- Other cards dim to 0.6 opacity
- Smooth transitions (0.6s)

## Mobile Behavior

- Images are visible by default at 70% opacity
- Overlay maintains 65% opacity for text readability
- No hover dimming effect
- Subtle scale on tap (optional)

## Troubleshooting

**Images not showing?**

- Verify file names match exactly: `card1.jpg`, `card2.jpg`, etc.
- Check they're in the `/assets/` folder
- Open browser DevTools (F12) → Console to see any 404 errors

**Images look stretched?**

- Ensure images are the correct aspect ratio (4:3 recommended)
- Use CSS `background-size: cover` (already applied)

**Performance is slow?**

- Reduce image file size (aim for 150–200KB each)
- Use JPG format instead of PNG
- Use responsive image formats (WebP as fallback)

## Advanced: Responsive Images

For better mobile performance, you can add multiple sizes:

```html
<div
  class="card-bg"
  style="
  background-image: url('assets/card1-sm.jpg');
  background-size: cover;
"
>
  <!-- Mobile size automatically used -->
</div>
```

Then create smaller versions for mobile:

- `card1-sm.jpg` (200–250KB, mobile size)
- `card1.jpg` (original, desktop size)

---

**Need help?** Review the [everything.html](../everything.html) file to see the structure of the cards and the CSS rules in [main.css](../main.css).

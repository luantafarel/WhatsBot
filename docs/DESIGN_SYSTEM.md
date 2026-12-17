# Design System & Visual Guide

## 🎨 Color Palette

### Primary Gradient
```
#667eea (Purple) → #764ba2 (Deep Purple)
```
Used for: Main background, buttons, navigation, accents

### Supporting Colors
- **Green**: #25d366 (WhatsApp green, secondary accent)
- **Red/Error**: #ef4444
- **Green/Success**: #10b981
- **Yellow/Warning**: #f59e0b
- **Blue/Info**: #3b82f6

### Neutral Colors
- **Dark Text**: #111827
- **Medium Text**: #374151
- **Light Text**: #6b7280
- **Background**: #f9fafb / #f3f4f6
- **Border**: #e5e7eb

---

## 📐 Typography

### Headings
- **H1**: 36px, Bold (700), Dark
- **H2**: 24px, SemiBold (600), Dark
- **H3**: 20px, SemiBold (600), Dark

### Body Text
- **Regular**: 14px, Normal (400)
- **Medium**: 14px, Medium (500)
- **SemiBold**: 14px, SemiBold (600)
- **Bold**: 14px, Bold (700)

### Small Text
- **Helper**: 12px, Normal (400)
- **Badge**: 12px, SemiBold (600)

---

## 🎯 Components

### Buttons

#### Primary Button
```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
color: white;
padding: 12px 24px;
border-radius: 10px;
box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
```
**Hover**: Slight translate up (-2px), enhanced shadow

#### Secondary Button
```css
background: #f3f4f6;
color: #374151;
border: 2px solid #d1d5db;
padding: 12px 24px;
border-radius: 10px;
```
**Hover**: Darker background, darker border

#### Danger Button
```css
background: #ef4444;
color: white;
padding: 12px 24px;
border-radius: 10px;
```
**Hover**: Darker red (#dc2626)

### Form Inputs

#### Focus State
```css
border: 2px solid #667eea;
background-color: white;
box-shadow: 0 0 0 4px rgba(102, 126, 234, 0.1);
```

#### Unfocused State
```css
border: 2px solid #e5e7eb;
background-color: #f9fafb;
```

### Cards & Containers

#### Main Card
```css
background: rgba(255, 255, 255, 0.95);
backdrop-filter: blur(10px);
border-radius: 16px;
box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
padding: 25-30px;
```

#### Hover Effect
```css
transform: translateY(-5px);
box-shadow: 0 12px 40px rgba(0, 0, 0, 0.15);
```

---

## 📱 Layout

### Container Max Width
- Desktop: 1200px
- Padding: 20-40px depending on context

### Grid Systems

#### Dashboard Grid
```css
grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
gap: 20px;
```

#### Bots Preview Grid
```css
grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
gap: 25px;
```

#### Form Grid (Two Column)
```css
grid-template-columns: 1fr 1fr;
gap: 30px;

@media (max-width: 1024px) {
  grid-template-columns: 1fr;
}
```

---

## ✨ Effects & Animations

### Transitions
- Standard: 0.3s ease
- Buttons: 0.3s ease on all properties
- Forms: 0.3s ease on border-color, box-shadow

### Hover Effects
- **Cards**: translateY(-5px)
- **Buttons**: translateY(-2px) for primary, background change for secondary
- **Links**: color change, underline

### Border Radius
- Small: 6-8px (form inputs, small components)
- Medium: 10px (buttons, cards)
- Large: 16px (main containers, cards)

### Shadows
- **Small**: 0 2px 10px rgba(0, 0, 0, 0.08)
- **Medium**: 0 8px 32px rgba(0, 0, 0, 0.1)
- **Large**: 0 12px 40px rgba(0, 0, 0, 0.15)

---

## 📋 Response Preview Styling

### Response Card
```css
background: white;
border-radius: 12px;
box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
border: 1px solid #e5e7eb;

/* Hover */
box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
```

### Message Types

#### Text Message
```
┌─────────────────┐
│ 💬 Text         │
│                 │
│ Your message    │
│ goes here       │
└─────────────────┘
```

#### Button Message
```
┌─────────────────────┐
│ 🔘 Button           │
│                     │
│ Your message text   │
├─────────────────────┤
│ [ Button 1  ]       │
│ [ Button 2  ]       │
│ [ Button 3  ]       │
└─────────────────────┘
```

#### Menu Message
```
┌──────────────────────┐
│ 📱 Menu              │
│                      │
│ Choose an option:    │
├──────────────────────┤
│ 💳 Option 1 Desc     │
│ ⚙️  Option 2 Desc     │
│ 📞 Option 3 Desc     │
└──────────────────────┘
```

---

## 🎓 Usage Guidelines

### When to Use Which Response Type

| Type | Use Case | Max Items |
|------|----------|-----------|
| **Text** | Simple answers, notifications | 1 |
| **Button** | 2-3 direct actions | 3 |
| **Quick Reply** | 2-4 quick options | Unlimited |
| **List** | Detailed options with descriptions | Unlimited |
| **Menu** | Main navigation, categorization | 4-6 |
| **Sequence** | Step-by-step, tutorials | Unlimited |
| **Conditional** | Smart logic based on conditions | Varies |

### Design Best Practices

✅ **DO**:
- Keep messages concise
- Use emojis meaningfully
- Provide context in every response
- Offer multiple navigation paths
- Test on mobile devices
- Keep button labels short
- Group related options together

❌ **DON'T**:
- Overwhelm with too many options
- Use unclear button labels
- Leave users with dead ends
- Make text too long for mobile
- Use too many different fonts
- Ignore response ordering
- Make important info hard to find

---

## 📱 Responsive Breakpoints

### Mobile First Approach
- **Mobile**: < 768px (single column, full-width)
- **Tablet**: 768px - 1024px (adjusted grid)
- **Desktop**: > 1024px (full layout)

### Adjustments by Breakpoint

#### Mobile (< 768px)
- Font sizes: -2-4px
- Padding: Reduced by ~20%
- Grid: Single column
- Buttons: Full width on forms
- Spacing: Reduced gaps

#### Tablet (768px - 1024px)
- Moderate grid adjustments
- Some full-width elements
- Adjusted padding
- Slightly smaller fonts

#### Desktop (> 1024px)
- Full multi-column layouts
- Maximum spacing
- Largest fonts
- Full cards with side panels

---

## 🔄 State Indicators

### Loading State
```css
opacity: 0.6;
cursor: not-allowed;
```

### Disabled State
```css
opacity: 0.6;
cursor: not-allowed;
pointer-events: none;
```

### Error State
```css
border-color: #ef4444;
box-shadow: 0 0 0 4px rgba(239, 68, 68, 0.1);
background-color: #fef2f2;
```

### Success State
```css
border-color: #10b981;
box-shadow: 0 0 0 4px rgba(16, 185, 129, 0.1);
background-color: #f0fdf4;
```

---

## 🎬 Animations

### Page Transition
```css
/* Fade in */
animation: fadeIn 0.3s ease-in;

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
```

### Button Hover
```css
transition: all 0.3s ease;
/* Slight lift and shadow enhancement */
transform: translateY(-2px);
box-shadow: enhanced;
```

### Input Focus
```css
transition: all 0.3s ease;
border-color: #667eea;
box-shadow: 0 0 0 4px rgba(102, 126, 234, 0.1);
```

---

## 🌙 Dark Mode Support

The design supports dark mode with CSS media queries:

```css
@media (prefers-color-scheme: dark) {
  background-color: #1f2937;
  color: #f3f4f6;
  border-color: #374151;
  /* ... other dark mode adjustments */
}
```

---

## 📊 Accessibility

- **Color Contrast**: WCAG AA compliant
- **Font Sizes**: Minimum 14px for body text
- **Button Size**: Minimum 44x44px for touch targets
- **Labels**: All form inputs have labels
- **Focus States**: Visible focus indicators
- **Semantic HTML**: Proper heading hierarchy
- **Alt Text**: Meaningful emoji descriptions

---

**Design System Version**: 1.0  
**Last Updated**: December 2026  
**Framework**: CSS3 + React  
**Status**: Active ✅

## Problem Statement
Store owners need a way to create urgency during sales events (like Black Friday, Flash Sales, or limited-time offers) using a customizable countdown timer. The timer needs to be flexible enough to accommodate different messages, calls to action, and layouts.

## Solution
A customizable `Countdown Banner` section that accepts dynamic blocks (Heading, Text, Timer, Button). This allows the merchant to build the promotional banner exactly how they want, reordering elements or omitting them as needed. The countdown will automatically calculate the remaining time based on a target date provided by the merchant.

## User Stories
1. As a merchant, I want to add a Countdown Timer section to my homepage or product page so that I can highlight a time-sensitive offer.
2. As a merchant, I want to add, remove, and reorder blocks (Heading, Timer, Text, Button) so that I can fully customize the layout of the banner.
3. As a merchant, I want to set the target end date and time for the countdown so that it automatically calculates the remaining time.
4. As a merchant, I want to configure an optional background image or background color for the banner so that it matches my current campaign's visual identity.
5. As a customer, I want to clearly see the remaining days, hours, minutes, and seconds so that I know exactly how much time I have left to purchase.
6. As a customer, I want the timer to accurately stop at zero without showing negative numbers so that the promotion clearly ends.

## Implementation Decisions
- **File Structure**: Create `sections/countdown-banner.liquid` and `assets/countdown-banner.css`.
- **Schema Blocks**: 
  - `heading` (type: text)
  - `text` (type: richtext)
  - `timer` (type: text, for the target date input, e.g., "YYYY-MM-DD HH:MM")
  - `button` (type: url and text)
- **JavaScript**: A lightweight Vanilla JS script (using `defer`) to handle the `setInterval` logic. It will read the target date from a `data-target-date` attribute on the timer block DOM element.
- **Performance Guidelines (from liquid-performance-guide)**:
  - If a background image is used, `loading="lazy"` will be applied unless explicitly set as eager by the merchant.
  - CSS will be scoped and loaded only when the section is present.
  - No `include` tags, only `render` if snippets are needed.

## Testing Decisions
- **Visual Testing**: Verify layout on 320px, 768px, 1024px, and 1440px.
- **Timer Logic Test**: Provide a past date; the timer should default to `00:00:00:00` and not throw JS errors. Provide a future date and ensure the math is correct across different timezones.
- **Block Reordering**: Ensure that adding `{{ block.shopify_attributes }}` allows seamless interaction and live updating inside the Shopify Theme Editor.

## Out of Scope
- Recurring timers (e.g., "restarts every 24 hours").
- Hiding the section entirely when the timer reaches zero (the section will remain visible, just showing zeros).

## Further Notes
- The styling will use `clamp()` for responsive typography to ensure numbers remain readable but don't break the layout on smaller screens.

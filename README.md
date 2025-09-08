# Frontend Mentor - Interactive pricing component solution

This is a solution to the [Interactive pricing component challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/interactive-pricing-component-t0m8PIyY8). Frontend Mentor challenges help you improve your coding skills by building realistic projects. 

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
- [Author](#author)
- [Acknowledgments](#acknowledgments)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the app depending on their device's screen size
- See hover states for all interactive elements on the page
- Use the slider and toggle to see prices for different page view numbers

### Links

- Solution URL: [Github](https://github.com/EAguayodev/Interactive-pricing-component-FRM)
- Live Site URL: [Netlify](https://your-live-site-url.com)

## My process

### Built with
- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- Desktop-first workflow

### What I learned


To see how you can add code snippets, see below:

```html
<div class="card-top" id="card-top">
        <p class="pageviews" id="pageviews">100k PAGEVIEWS</p>
        <span class="price-value" id="price-value">
          &dollar;16.00
          <span class="month-value">/ month</span>
        </span>
      </div>
```
```css
.pricing-card.yearly-active .year-value {
    display: inline;
}

.pricing-card .discount {
    display: none;
}

.pricing-card.yearly-active .discount {
    display: inline;
}
```
```js

const tiers = [
  { views: "10K", price: 8 },
  { views: "50K", price: 12 },
  { views: "100K", price: 16 },
  { views: "500K", price: 24 },
  { views: "1M", price: 36 },
];
```

### Continued development
For continued development I willbe continuing my learnings by continuing to complete the junior and intermediate challenges both free and premium.


### Useful resources

- [w3schools](https://www.w3schools.com/howto/howto_js_rangeslider.asp) - This helped me for XYZ reason. I really liked this pattern and will use it going forward.

## Author
- Frontend Mentor - [@yourusername](https://www.frontendmentor.com)

## Acknowledgments
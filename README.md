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
- Live Site URL: [Netlify](https://nteractive-rating-component.netlify.app/)

## My process

### Built with
- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- Desktop-first workflow

### What I learned
My main learning happened while implementing the pricing toggle feature. I needed the displayed pricing to update based on whether the user selected yearly or monthly billing. The most challenging part was connecting the toggle behavior with the input range slider so that as the user scrolled left or right, the pricing dynamically updated. This helped me better understand how to combine event listeners with DOM manipulation to make UI components feel more interactive and intuitive.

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
For continued development, I plan to push my skills further by consistently working through both junior and intermediate Frontend Mentor challenges, across both free and premium tiers. My focus will be on sharpening my ability to structure projects with clean, reusable code, while also experimenting with different approaches to problem-solving.

I also want to use these challenges as a way to practice balancing functionality with design fidelity—making sure my solutions not only meet the technical requirements but also stay true to the original design specifications. As I progress, I’ll keep challenging myself to use more advanced JavaScript features, CSS methodologies, and possibly start layering in frameworks when the project calls for it.


### Useful resources

- [w3schools](https://www.w3schools.com/howto/howto_js_rangeslider.asp) - This helped me for XYZ reason. I really liked this pattern and will use it going forward.

## Author
- Frontend Mentor - [@yourusername](https://www.frontendmentor.com)

## Acknowledgments
A big thank you to Frontend Mentor
 for providing such well-structured challenges that continually push me to learn and improve. These projects give me the opportunity to practice real-world scenarios in HTML, CSS, and JavaScript while refining both my problem-solving and design-to-code skills.
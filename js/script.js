const slider = document.getElementById("value-slider");
const views = document.getElementById("pageviews");
const priceValue = document.getElementById("price-value");
const monthValue = document.querySelector(".month-value");
const toggle = document.getElementById("toggle");
const pricingCard = document.querySelector(".pricing-card");

const tiers = [
  { views: "10K", price: 8 },
  { views: "50K", price: 12 },
  { views: "100K", price: 16 },
  { views: "500K", price: 24 },
  { views: "1M", price: 36 },
];

function update() {
  const idx = Math.min(Math.floor((slider.value - 1) / 20), 4);
  const yearly = pricingCard.classList.contains("yearly-active");
  const price = yearly ? tiers[idx].price * 0.75 : tiers[idx].price;
  views.innerText = `${tiers[idx].views} PAGEVIEWS`;
  priceValue.childNodes[0].nodeValue = `$${price.toFixed(2)} `;
  monthValue.style.display = yearly ? "none" : "inline";
  yearValue.style.display = yearly ? "inline" : "none";
}

slider.addEventListener("input", update);
toggle.addEventListener("change", () => {
  pricingCard.classList.toggle("yearly-active", toggle.checked);
  update();
});

update();
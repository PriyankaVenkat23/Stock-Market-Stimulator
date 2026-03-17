// ===============================
// LIVE CHART LOGIC (DJANGO SAFE)
// ===============================

document.addEventListener("DOMContentLoaded", function () {

const sold = JSON.parse(localStorage.getItem("lastSold"));

if (!sold) {
  alert("No active trade found");
  window.location.href = "/sell/";
  return;
}

const stockNameEl = document.getElementById("stockName");
const qtyEl = document.getElementById("stockQty");
const entryEl = document.getElementById("entryPrice");
const currentEl = document.getElementById("currentPrice");
const plEl = document.getElementById("plValue");

let prices = [];
let labels = [];

let currentPrice = sold.current;
let entryPrice = sold.open;

// UI INIT
stockNameEl.textContent = sold.stock;
qtyEl.textContent = sold.qty;
entryEl.textContent = entryPrice;

// ===============================
// CHART
// ===============================

const ctx = document.getElementById("liveChart");

const chart = new Chart(ctx, {

type: "line",

data: {

labels,

datasets: [{
label: "Price",
data: prices,
borderColor: "lime",
tension: 0.3

}]

},

options: {

animation: false,

scales: {

x: { display: false },

y: {
ticks: { color: "#ddd" }
}

}

}

});


// ===============================
// LIVE PRICE UPDATE
// ===============================

setInterval(() => {

const change =
Math.floor(Math.random() * 10 - 5);

currentPrice += change;

labels.push("");
prices.push(currentPrice);

currentEl.textContent = currentPrice;

const pl =
(currentPrice - entryPrice) * sold.qty - 1;

plEl.textContent =
(pl >= 0 ? "+" : "") + pl;

plEl.style.color =
pl >= 0 ? "lime" : "red";

chart.data.datasets[0].borderColor =
pl >= 0 ? "lime" : "red";

chart.update();

}, 2000);


// ===============================
// SELL NOW BUTTON
// ===============================

document.getElementById("sellNowBtn").onclick = () => {

localStorage.setItem("finalTrade", JSON.stringify({

...sold,
finalPrice: currentPrice

}));

window.location.href = "/trade-summary/";

};


// ===============================
// SIDEBAR EXIT HANDLING
// ===============================

const exitModal =
document.getElementById("exitModal");

const navLinks =
document.querySelectorAll(".nav-link");

navLinks.forEach(link => {

link.addEventListener("click", (e) => {

e.preventDefault();

exitModal.style.display = "flex";

});

});


document.getElementById("closeExit").onclick = () => {

exitModal.style.display = "none";

};


document.getElementById("continueTrade").onclick = () => {

exitModal.style.display = "none";

};


document.getElementById("stopTrade").onclick = () => {

localStorage.setItem("finalTrade", JSON.stringify({

...sold,
finalPrice: currentPrice

}));

window.location.href = "/trade-summary/";

};

});
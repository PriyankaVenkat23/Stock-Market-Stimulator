// ===============================
// TRADE SUMMARY LOGIC (DJANGO SAFE)
// ===============================

document.addEventListener("DOMContentLoaded", function () {

const trade = JSON.parse(localStorage.getItem("finalTrade"));

const userEl = document.getElementById("tsUser");
const stockEl = document.getElementById("tsStock");
const qtyEl = document.getElementById("tsQty");
const openEl = document.getElementById("tsOpen");
const currentEl = document.getElementById("tsCurrent");
const plEl = document.getElementById("tsPL");


// ===============================
// SAFETY CHECK
// ===============================

if (!trade) {

stockEl.textContent = "No trade found";

return;

}


// ===============================
// USERNAME
// ===============================

const username =
localStorage.getItem("tq_username") || "Trader";


// ===============================
// TRADE DATA
// ===============================

const opening = trade.open;
const current = trade.finalPrice;
const qty = trade.qty;


// ===============================
// PROFIT / LOSS CALCULATION
// ===============================

const pl =
(current - opening) * qty - 1; // commission ₹1


// ===============================
// UI UPDATE
// ===============================

userEl.textContent = username;
stockEl.textContent = trade.stock;
qtyEl.textContent = qty;
openEl.textContent = opening;
currentEl.textContent = current;

plEl.textContent =
(pl >= 0 ? "+" : "") + pl;

plEl.style.color =
pl >= 0 ? "lime" : "red";


// ===============================
// BALANCE UPDATE
// ===============================

let balance =
parseInt(localStorage.getItem("balance")) || 100000;

balance += pl;

localStorage.setItem("balance", balance);


// ===============================
// SAVE TRADE HISTORY
// ===============================

let history =
JSON.parse(localStorage.getItem("tradeHistory")) || [];

history.push({

user: username,
stock: trade.stock,
qty: qty,
opening: opening,
current: current,
pl: pl,
time: new Date().toLocaleString()

});

localStorage.setItem(
"tradeHistory",
JSON.stringify(history)
);

});
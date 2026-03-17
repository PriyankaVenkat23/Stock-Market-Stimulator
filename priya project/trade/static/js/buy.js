// ===============================
// BUY PAGE LOGIC (DJANGO SAFE)
// ===============================

document.addEventListener("DOMContentLoaded", function () {

const stocks = [
  "APPLE","TESLA","GOOGLE","AMAZON","META",
  "NETFLIX","INTEL","IBM","ORACLE","NVIDIA",
  "PAYPAL","ADOBE","SPOTIFY","UBER","AIRBNB"
];

const tableBody = document.getElementById("buyTable");
const modal = document.getElementById("buyModal");
const modalDetails = document.getElementById("modalDetails");

let selectedData = null;

// username
const username = localStorage.getItem("tq_username") || "Trader";

// purchased stocks
let purchasedStocks =
JSON.parse(localStorage.getItem("purchasedStocks")) || [];

// balance
let balance =
parseInt(localStorage.getItem("balance")) || 100000;


// ===============================
// RENDER STOCK TABLE
// ===============================

stocks.forEach(stock => {

const openPrice = Math.floor(Math.random() * 500) + 100;

const currentPrice =
openPrice + Math.floor(Math.random() * 20 - 10);

let qty = 1;

const row = document.createElement("tr");

row.innerHTML = `
<td>${stock}</td>

<td>₹${openPrice}</td>

<td style="color:${currentPrice >= openPrice ? 'lime' : 'red'}">
₹${currentPrice}
</td>

<td>
<button class="qty-btn">-</button>

<span class="qty-val">${qty}</span>

<button class="qty-btn">+</button>
</td>

<td>
<button class="buy-btn">Buy</button>
</td>
`;

const decBtn = row.querySelectorAll(".qty-btn")[0];
const incBtn = row.querySelectorAll(".qty-btn")[1];
const qtySpan = row.querySelector(".qty-val");
const buyBtn = row.querySelector(".buy-btn");


// quantity increase
incBtn.onclick = () => {
qty++;
qtySpan.textContent = qty;
};


// quantity decrease
decBtn.onclick = () => {

if (qty > 1) {
qty--;
qtySpan.textContent = qty;
}

};


// buy click
buyBtn.onclick = () => {

const now = new Date().toLocaleString();

const totalAmount = currentPrice * qty;


// balance check
if (totalAmount > balance) {

alert("Insufficient balance");

return;

}

selectedData = {

stock: stock,
open: openPrice,
current: currentPrice,
qty: qty,
time: now,
user: username

};


// modal info
modalDetails.innerHTML = `
<b>User:</b> ${username}<br>
<b>Stock:</b> ${stock}<br>
<b>Quantity:</b> ${qty}<br>
<b>Opening Price:</b> ₹${openPrice}<br>
<b>Current Price:</b> ₹${currentPrice}<br>
<b>Total Amount:</b> ₹${totalAmount}<br>
<b>Available Balance:</b> ₹${balance}<br>
<b>Date:</b> ${now}
`;

modal.style.display = "flex";

};

tableBody.appendChild(row);

});


// ===============================
// CLOSE MODAL
// ===============================

document.getElementById("closeModal").onclick = () => {

modal.style.display = "none";

};


// ===============================
// CONFIRM BUY
// ===============================

document.getElementById("confirmBuy").onclick = () => {

if (!selectedData) return;

const cost =
selectedData.current * selectedData.qty;


// deduct balance
balance -= cost;

localStorage.setItem("balance", balance);


// save purchased stock
purchasedStocks.push(selectedData);

localStorage.setItem(
"purchasedStocks",
JSON.stringify(purchasedStocks)
);

modal.style.display = "none";


// redirect to sell page
window.location.href = "/sell/";

};


// ===============================
// SKIP BUY → LIVE CHART
// ===============================

document.getElementById("confirmSell").onclick = () => {

modal.style.display = "none";

window.location.href = "/live-chart/";

};


// ===============================
// CLOSE MODAL OUTSIDE CLICK
// ===============================

window.onclick = (e) => {

if (e.target === modal)

modal.style.display = "none";

};

});
// ===============================
// SELL PAGE LOGIC (DJANGO SAFE)
// ===============================

document.addEventListener("DOMContentLoaded", function () {

let purchased =
JSON.parse(localStorage.getItem("purchasedStocks")) || [];

// ensure array
if (!Array.isArray(purchased)) {
  purchased = [purchased];
}

const tbody = document.getElementById("sellTableBody");
const modal = document.getElementById("sellModal");
const details = document.getElementById("sellDetails");

let selectedIndex = null;


// ===============================
// RENDER TABLE
// ===============================

function renderTable() {

tbody.innerHTML = "";

if (purchased.length === 0) {

tbody.innerHTML =
`<tr><td colspan="6">No purchased stocks</td></tr>`;

return;

}

purchased.forEach((item, index) => {

const current =
item.current + Math.floor(Math.random() * 10 - 5);

const pl =
(current - item.open) * item.qty - 1; // commission ₹1

const row = document.createElement("tr");

row.innerHTML = `
<td>${item.stock}</td>

<td>${item.qty}</td>

<td>₹${item.open}</td>

<td>₹${current}</td>

<td style="color:${pl >= 0 ? 'lime' : 'red'}">
${pl >= 0 ? '+' : ''}${pl}
</td>

<td>
<button class="buy-btn">Sell</button>
</td>
`;

row.querySelector("button").onclick = () => {

selectedIndex = index;

const now = new Date().toLocaleString();

const username = localStorage.getItem("tq_username");

const user =
username && username.trim() !== ""
? username
: "Trader";

details.innerHTML = `
<b>User:</b> ${user}<br>
<b>Stock:</b> ${item.stock}<br>
<b>Qty:</b> ${item.qty}<br>
<b>Entry:</b> ₹${item.open}<br>
<b>Current:</b> ₹${current}<br>
<b>Date:</b> ${now}
`;

modal.style.display = "flex";

};

tbody.appendChild(row);

});

}

renderTable();


// ===============================
// CLOSE MODAL
// ===============================

document.getElementById("closeSell").onclick = () => {

modal.style.display = "none";

};


// ===============================
// CONFIRM SELL
// ===============================

document.getElementById("confirmSell").onclick = () => {

const sold =
purchased.splice(selectedIndex, 1)[0];

localStorage.setItem(
"purchasedStocks",
JSON.stringify(purchased)
);

localStorage.setItem(
"lastSold",
JSON.stringify(sold)
);

modal.style.display = "none";

// redirect to live chart (Django URL)
window.location.href = "/live-chart/";

};


// ===============================
// CLOSE OUTSIDE CLICK
// ===============================

window.onclick = (e) => {

if (e.target === modal)
modal.style.display = "none";

};

});
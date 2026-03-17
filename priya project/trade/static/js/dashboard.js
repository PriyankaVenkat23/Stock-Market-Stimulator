// ===============================
// DASHBOARD LOGIC (DJANGO SAFE)
// ===============================

document.addEventListener("DOMContentLoaded", function () {

const body = document.getElementById("dashboardBody");
const noTrades = document.getElementById("noTrades");

if (!body) return;

const history =
JSON.parse(localStorage.getItem("tradeHistory")) || [];


// ===============================
// NO TRADES
// ===============================

if (history.length === 0) {

if (noTrades)

noTrades.style.display = "block";

return;

}

if (noTrades)

noTrades.style.display = "none";


// ===============================
// RENDER TRADE HISTORY
// ===============================

history.forEach(trade => {

const row = document.createElement("tr");

row.innerHTML = `
<td>${trade.time}</td>

<td>${trade.stock}</td>

<td>${trade.qty}</td>

<td>₹${trade.opening}</td>

<td>₹${trade.current}</td>

<td class="${trade.pl >= 0 ? 'profit' : 'loss'}">

${trade.pl >= 0 ? '+' : ''}${trade.pl}

</td>
`;

body.appendChild(row);

});

});
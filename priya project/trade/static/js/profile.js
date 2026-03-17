// ===============================
// PROFILE PAGE LOGIC (DJANGO SAFE)
// ===============================

document.addEventListener("DOMContentLoaded", function () {


// ===============================
// BASIC USER INFO
// ===============================

const name = localStorage.getItem("tq_username") || "Trader";
const gender = (localStorage.getItem("tq_gender") || "").toLowerCase();
const balance = localStorage.getItem("balance") || "0";

document.getElementById("profileName").textContent =name;

document.getElementById("profileBalance").textContent =
"₹ " + Number(balance);


// ===============================
// TRADE ID (AUTO GENERATE)
// ===============================

let tradeId = localStorage.getItem("tq_id");

if (!tradeId) {

tradeId =
"TQ" + Math.floor(1000 + Math.random() * 9000);

localStorage.setItem("tq_id", tradeId);

}

document.getElementById("profileId").textContent = tradeId;


// ===============================
// AVATAR (GENDER FIX)
// ===============================

const profileAvatar =
document.getElementById("profileAvatar");

if (profileAvatar) {

if (gender === "male") {

profileAvatar.src = "/static/images/ava2.jpg";

} 

else if (gender === "female") {

profileAvatar.src = "/static/images/ava5.jpg";

}

else {

profileAvatar.src = "/static/images/ava5.jpg";

}

}


// ===============================
// BUY COUNT
// ===============================

let purchasedStocks =
JSON.parse(localStorage.getItem("purchasedStocks")) || [];

if (!Array.isArray(purchasedStocks)) {

purchasedStocks = [];

}

const buys = purchasedStocks.length;


// ===============================
// SELL + PROFIT / LOSS
// ===============================

const history =
JSON.parse(localStorage.getItem("tradeHistory")) || [];

const sells = history.length;

let profit = 0;
let loss = 0;

history.forEach(t => {

if (t.pl >= 0)

profit += t.pl;

else

loss += Math.abs(t.pl);

});

document.getElementById("totalBuys").textContent = buys;

document.getElementById("totalSells").textContent = sells;

document.getElementById("totalProfit").textContent = "₹" + profit;

document.getElementById("totalLoss").textContent = "₹" + loss;


// ===============================
// LOGOUT
// ===============================

document.getElementById("logoutBtn").onclick = () => {

window.location.href = "/login/";

};


// ===============================
// DELETE ACCOUNT
// ===============================

document.getElementById("deleteBtn").onclick = () => {

if (confirm("Are you sure you want to delete your account?")) {

localStorage.clear();

window.location.href = "/";

}

};

});
// ===============================
// RANDOM LEADERBOARD (DJANGO SAFE)
// ===============================

document.addEventListener("DOMContentLoaded", function () {

const body = document.getElementById("leaderboardBody");

if (!body) return;

const names = [
  "Arjun","Divya","Karthik","Meena","Rahul",
  "Sneha","Vijay","Priya","Anand","Nisha",
  "Rohit","Sanjay","Keerthi","Aishwarya"
];

// generate 10 random traders
let leaderboard = [];

for (let i = 0; i < 10; i++) {

leaderboard.push({

name: names[Math.floor(Math.random() * names.length)],

trades: Math.floor(Math.random() * 50) + 1,

profit: Math.floor(Math.random() * 5000 - 2000) // -2000 to +3000

});

}

// sort by profit (highest first)
leaderboard.sort((a, b) => b.profit - a.profit);


// render table
leaderboard.forEach((user, index) => {

const row = document.createElement("tr");

row.innerHTML = `
<td>${index + 1}</td>

<td>${user.name}</td>

<td>${user.trades}</td>

<td class="${user.profit >= 0 ? 'profit' : 'loss'}">

${user.profit >= 0 ? '+' : ''}${user.profit}

</td>
`;

body.appendChild(row);

});

});
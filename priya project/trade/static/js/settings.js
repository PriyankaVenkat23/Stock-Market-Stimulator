// ===============================
// SETTINGS PAGE LOGIC (DJANGO SAFE)
// ===============================

document.addEventListener("DOMContentLoaded", function () {

// ===============================
// USERNAME EDIT
// ===============================

const usernameInput = document.getElementById("usernameInput");
const saveBtn = document.getElementById("saveUsername");
const msg = document.getElementById("usernameMsg");

// Load current username
const currentName = localStorage.getItem("tq_username");

if (usernameInput && currentName) {
  usernameInput.value = currentName;
}

// Save username
if (saveBtn) {
  saveBtn.onclick = () => {

    const newName = usernameInput.value.trim();

    if (newName === "") {

      msg.textContent = "Username cannot be empty";
      msg.style.color = "#ef4444";

      return;
    }

    localStorage.setItem("tq_username", newName);

    msg.textContent = "Username updated successfully";
    msg.style.color = "#22c55e";

  };
}


// ===============================
// DARK MODE TOGGLE
// ===============================

const body = document.getElementById("appBody");
const toggle = document.getElementById("darkToggle");

// Load saved mode
const darkMode = localStorage.getItem("darkMode");

if (darkMode === "on") {

  if (body) body.classList.add("dark-mode");

  if (toggle) toggle.checked = true;

}

// Toggle dark mode
if (toggle) {

  toggle.onchange = () => {

    if (toggle.checked) {

      body.classList.add("dark-mode");
      localStorage.setItem("darkMode", "on");

    } else {

      body.classList.remove("dark-mode");
      localStorage.setItem("darkMode", "off");

    }

  };

}

});
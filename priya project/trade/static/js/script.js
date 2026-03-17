// ===============================
// COMMON DOM READY
// ===============================
document.addEventListener("DOMContentLoaded", () => {

  /* ===============================
     INDEX PAGE
  =============================== */
  const startBtn = document.getElementById("startBtn");

  if (startBtn) {
    startBtn.addEventListener("click", () => {
      window.location.href = "/login/";
    });
  }


  /* ===============================
   LOGIN PAGE VALIDATION
=============================== */



  /* ===============================
     SIGNUP PAGE – OTP DEMO
  =============================== */
  const getOtpBtn = document.getElementById("getOtpBtn");
  const signupBtn = document.getElementById("signupBtn");

  let generatedOtp = "";
  let locked = false;

  if (getOtpBtn) {

    getOtpBtn.addEventListener("click", () => {

      const nameInput = document.getElementById("signName");
      const mobileInput = document.getElementById("signMobile");
      const passwordInput = document.getElementById("signPassword");
      const otpInput = document.getElementById("otpInput");
      const genderInput = document.querySelector('input[name="gender"]:checked');
      const error = document.getElementById("signError");

      if (!nameInput.value || !mobileInput.value || !passwordInput.value || !genderInput) {

        error.textContent = "Fill all details including gender";
        return;

      }

      /* OTP GENERATION (Demo) */
      generatedOtp = Math.floor(1000 + Math.random() * 9000).toString();

      otpInput.disabled = false;
      otpInput.value = generatedOtp;

      otpInput.style.color = "green";
      otpInput.style.fontWeight = "bold";
      otpInput.style.textAlign = "center";

      nameInput.disabled = true;
      mobileInput.disabled = true;
      passwordInput.disabled = true;

      locked = true;

      error.textContent = "OTP generated (demo)";
    });

  }


  if (signupBtn) {

    signupBtn.addEventListener("click", () => {

      const otpInput = document.getElementById("otpInput");
      const error = document.getElementById("signError");

      if (!locked) {

        error.textContent = "Generate OTP first";
        return;

      }

      if (otpInput.value !== generatedOtp) {

        error.textContent = "Invalid OTP";
        return;

      }

      /* SUCCESS MESSAGE ONLY
         Actual account creation
         will be handled by Django backend */

      alert("OTP verified successfully. Continue signup.");

    });

  }


  document.addEventListener("DOMContentLoaded", () => {

  /* -------- BALANCE COLOR -------- */
document.addEventListener("DOMContentLoaded", () => {

const balanceEl = document.getElementById("balanceAmount");

if (balanceEl) {

const balanceValue = parseFloat(balanceEl.textContent.replace("₹","").trim());

if (balanceValue >= 0) {
balanceEl.style.color = "limegreen";
} else {
balanceEl.style.color = "green";
}

}

});


  /* -------- USERNAME -------- */

  const userNameEl = document.getElementById("welcomeUser");

  if (userNameEl) {

    if (userNameEl.textContent.trim() === "") {
      userNameEl.textContent = "Trader";
    }

  }


  /* -------- AVATAR -------- */

  const avatarImg = document.getElementById("userAvatar");

  if (avatarImg) {

    const gender = avatarImg.dataset.gender;

    if (gender === "female") {
      avatarImg.src = "/static/images/ava5.jpg";
    }

    else if (gender === "male") {
      avatarImg.src = "/static/images/ava2.jpg";
    }

    else {
      avatarImg.src = "/static/images/ava5.jpg";
    }

  }

});

});
// index.js (pure JS file - NO <script> tags)

// LOGIN form submit handler
document.getElementById("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  

    // 1. Check for hardcoded admin
  if (email === "ajith@gmail.com" && password === "2255") {
    alert("Admin login successful");
    window.location.href = "/pages/admin.html";
    return;
  }

  // 2. Else: normal user login flow
  try {
    const res = await fetch("/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, pswd: password }),
    });

    const data = await res.json();

    if (data.success) {
      alert("Login successful!");
      window.location.href = "/pages/success.html"; // normal user page
    } else {
      alert(data.message || "Login failed");
    }
  } catch (err) {
    alert("Something went wrong. Try again later!");
    console.error(err);
  }
});

// SIGNUP form submit handler
document.getElementById("signupForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const username = document.getElementById("signupUsername").value;
  const email = document.getElementById("signupEmail").value;
  const mobile = document.getElementById("signupMobile").value;
  const password = document.getElementById("signupPassword").value;


  console.log({username, email, mobile, password});
  try {
    const res = await fetch("/auth/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ txt: username, email, broj: mobile, pswd: password })
    });

    const data = await res.json();

    if (data.success) {
      alert("Signup successful! You can now login ");
      document.getElementById("chk").checked = false;
    } else {
      alert(data.message || "Signup failed ");
    }
  } catch (err) {
    alert("Error while signing up!");
    console.error(err);
  }
});






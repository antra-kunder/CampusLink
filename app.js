const btn = document.getElementById("loginBtn");

btn.addEventListener("click", function () {
  const email = document.getElementById("email").value;

  if (!email) {
    alert("Enter email");
    return;
  }

  localStorage.setItem("userEmail", email);

  window.location.href = "dashboard.html";
});
let getData = new URLSearchParams(window.location.search).get("id");
console.log("Bus ID:", getData);

let details = JSON.parse(localStorage.getItem("userDatas")) || [];

document.getElementById("form").addEventListener("submit", (e) => {
  e.preventDefault();

  let email = e.target[0].value;
  let password = e.target[1].value;

  let msg = document.getElementById("msg");
  let passwordRegex = /^[a-zA-Z0-9]{8}$/;

  // Password Validation
  if (!passwordRegex.test(password)) {
    msg.innerHTML = "Password must be exactly 8 letters/numbers";
    msg.style.color = "red";

    setTimeout(() => msg.innerHTML = "", 2000);
    return;
  }

  // Check existing email
  if (details.some((data) => data.email === email)) {
    alert("User already exists with this email");
    return;
  }

  // Store user data (Without Name)
  let dataStore = {
    email,
    password,
    booking: [],
    id: Date.now()
  };

  details.push(dataStore);

  localStorage.setItem("userDatas", JSON.stringify(details));
  localStorage.setItem("user-data", JSON.stringify(email));

  msg.innerHTML = "Registration Successful";
  msg.style.color = "green";

 


  setTimeout(() => {
    msg.innerHTML = "";
    window.location.href = `./seat_selection.html?id=${getData}`;
  }, 1500);
});
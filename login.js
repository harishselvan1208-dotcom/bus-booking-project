
let getData = new URLSearchParams(window.location.search).get("id");
console.log(getData);


let users = JSON.parse(localStorage.getItem("userDatas")) || [];

document.getElementById("form").addEventListener("submit", (e) => {
  e.preventDefault();

  let email = e.target[0].value;
  let password = e.target[1].value;
  let msg = document.getElementById("msg");

  // find registered user
  let user = users.find(
    (data) => data.email === email && data.password === password
  );

  if (!user) {
    msg.innerHTML = "Email or Password wrong ";
    msg.style.color = "red";

    setTimeout(() => (msg.innerHTML = ""), 2000);
    return;
  }
let dataStore = {
    email,
    password,
     booking:[],
    id: Date.now()
  };

  
  // ✅ login success
  localStorage.setItem("userIdentity", JSON.stringify(user.email));

  msg.innerHTML = "Login Successful ";
  msg.style.color = "green";




  setTimeout(() => {
     window.location.href = `./seat_selection.html?id=${getData}`; 
  }, 1500);
});

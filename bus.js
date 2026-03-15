

let busData = JSON.parse(localStorage.getItem("buses-page")) || [];
console.log(busData);


// ---------------- CITY LIST ----------------

let cities = [
  "Bangalore",
  "Chennai",
  "Dharmapuri",
  "Trichy",
  "Coimbatore",
  "Hosur",
  "Krishnagiri",
  "Salem"
];

// localStorage.setItem("cities", JSON.stringify(cities));


// ---------------- INPUT ELEMENTS ----------------

let fromInput = document.getElementById("fromInput");
let toInput = document.getElementById("toInput");

let fromDropdown = document.getElementById("fromDropdown");
let toDropdown = document.getElementById("toDropdown");


// ---------------- COMMON SEARCH FUNCTION ----------------

function setupSearch(input, dropdown) {

  input.addEventListener("keyup", function () {

    let value = input.value.toLowerCase();
    dropdown.innerHTML = "";

    if (value === "") {
      dropdown.style.display = "none";
      return;
    }

    let filter = cities.filter(city =>
      city.toLowerCase().includes(value)
    );

    filter.forEach(city => {

      let div = document.createElement("div");
      div.innerText = city;
      div.className = "city-item";

      div.onclick = function () {
        input.value = city;
        dropdown.style.display = "none";
      };

      dropdown.appendChild(div);
    });

    dropdown.style.display = "block";
  });
}

// Apply for both
setupSearch(fromInput, fromDropdown);
setupSearch(toInput, toDropdown);


// ---------------- CLICK OUTSIDE CLOSE ----------------

document.addEventListener("click", function (e) {

  if (!fromInput.contains(e.target) && !fromDropdown.contains(e.target)) {
    fromDropdown.style.display = "none";
  }

  if (!toInput.contains(e.target) && !toDropdown.contains(e.target)) {
    toDropdown.style.display = "none";
  }

});


// ---------------- BUS DATA ----------------

let buses = [
  {
    id: 1,
    img: "https://static.abhibus.com/web/Ahemdabad.png",
    h5: "Trichy → Chennai",
  },
  {
    id: 2,
    img: "https://static.abhibus.com/web/pune.png",
    h5: "Bangalore → Coimbatore",
  },
  {
    id: 3,
    img: "https://static.abhibus.com/web/mumbai.png",
    h5: "Chennai → Hyderabad",
  },
  {
    id: 4,
    img: "https://static.abhibus.com/web/Tirupathi.png",
    h5: "Bangalore → Trichy",
  },
  {
    id: 5,
    img: "https://static.abhibus.com/web/chennai.png",
    h5: "Hosur → Tirupathi",
  },
];

localStorage.setItem("buses-page", JSON.stringify(buses));


// ---------------- RENDER BUSES ----------------

function re_render() {

  document.getElementById("buses-child").innerHTML =
    buses.map(item => {

      let { id, img, h5 } = item;

      return `
        <div class="route-card">
          <img src="${img}" alt="bus-image">
          <h5>${h5}</h5>
          <button class="btn" onclick="View1(${id})">
            View Buses
          </button>
        </div>
      `;
    }).join("");
}


// ---------------- VIEW FUNCTION ----------------

function View1(itemId) {

  console.log("btn clicked for item ID:", itemId);

  window.location.href = `./bus_search.html?id=${itemId}`;
}


// ---------------- INITIAL CALL ----------------

re_render();
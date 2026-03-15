// ---------------- GET USERS ----------------
let details = JSON.parse(localStorage.getItem("userDatas")) || [];
console.log("All Users:", details);


// ---------------- BUS DATA ----------------
let busseate = [
    {
        id: 1,
        img: "https://static.abhibus.com/img/assured_partner/assured-svg-log0.svg",
        offer: "Upto ₹50 off Code:RETURN500W",
        h5: "NueGo",
        bus: "Bharat Benz AC Seater/Sleeper",
        berth: "10 Single Berth",
        time_1: "16:15",
        p_1: "Chennai",
        houres: "9h 20m",
        time_2: "01:35",
        p_2: "Coimbatore",
        save: "Save ₹50",
        price: "₹1,200",
        from: "₹499",
        select_seats: "Select Seats",
    },
    {
        id: 2,
        img: "https://static.abhibus.com/img/assured_partner/assured-svg-log0.svg",
        offer: "Upto ₹50 off Code:RETURN500W",
        h5: "NO 1 AIR Travels",
        bus: "Bharat Benz AC Seater/Sleeper",
        berth: "11 Single Berth",
        time_1: "16:15",
        p_1: "Dharamapuri",
        houres: "3h 20m",
        time_2: "01:35",
        p_2: "Coimbatore",
        save: "Save ₹50",
        price: "₹1,200",
        from: "₹599",
        select_seats: "Select Seats",
    },
    {
        id: 3,
        img: "https://static.abhibus.com/img/assured_partner/assured-svg-log0.svg",
        offer: "Upto ₹50 off Code:RETURN500W",
        h5: "FlixBus",
        bus: "Bharat Benz AC Seater/Sleeper",
        berth: "15 Single Berth",
        time_1: "16:15",
        p_1: "Chennai",
        houres: "6h 00m",
        time_2: "01:35",
        p_2: "Salem",
        save: "Save ₹50",
        price: "₹1,200",
        from: "₹699",
        select_seats: "Select Seats",
    },
    {
        id: 4,
        img: "https://static.abhibus.com/img/assured_partner/assured-svg-log0.svg",
        offer: "Upto ₹50 off Code:RETURN500W",
        h5: "IntrCity SmartBus",
        bus: "Bharat Benz AC Seater/Sleeper",
        berth: "19 Single Berth",
        time_1: "16:15",
        p_1: "Salem",
        houres: "2h 20m",
        time_2: "01:35",
        p_2: "Trichy",
        save: "Save ₹50",
        price: "₹1,200",
        from: "₹799",
        select_seats: "Select Seats",
    },
    {
        id: 5,
        img: "https://static.abhibus.com/img/assured_partner/assured-svg-log0.svg",
        offer: "Upto ₹50 off Code:RETURN500W",
        h5: "Harish SmartBus",
        bus: "Bharat Benz AC Seater/Sleeper",
        berth: "19 Single Berth",
        time_1: "16:15",
        p_1: "Dharamapuri",
        houres: "2h 20m",
        time_2: "01:35",
        p_2: "Trichy",
        save: "Save ₹50",
        price: "₹1,200",
        from: "₹479",
        select_seats: "Select Seats",
    }
];


// Optional store
localStorage.setItem("busseate-page", JSON.stringify(busseate));


// ---------------- RENDER BUS CARDS ----------------
function re_render() {

    let container = document.getElementById("bus_Card");

    if (!container) return;

    container.innerHTML = busseate.map((item) => {

        return `
        <div class="top">

            <div class="left">
                <span class="assured">
                    <img onclick="viewDetails(${item.id})"
                        style="width:50px;height:50px;cursor:pointer;"
                        src="${item.img}">
                </span>

                <span class="offer">${item.offer}</span>

                <h5>${item.h5}</h5>
                <p class="bus">${item.bus}</p>
                <span class="berth">${item.berth}</span>
            </div>

            <div class="center">
                <div>
                    <h6>${item.time_1}</h6>
                    <p>${item.p_1}</p>
                </div>

                <div class="duration">
                    <hr>
                    <span>${item.houres}</span>
                    <hr>
                </div>

                <div>
                    <h6>${item.time_2}</h6>
                    <p>${item.p_2}</p>
                </div>
            </div>

            <div class="right">
                <div class="save">${item.save}</div>

                <p class="price">
                    <s>${item.price}</s>
                </p>

                <h6>From ${item.from}</h6>

                <button onclick="viewDetails(${item.id})">
                    ${item.select_seats}
                </button>
            </div>

        </div>
        `;

    }).join("");
}


// ---------------- VIEW DETAILS ----------------
function viewDetails(itemId) {

    let selectedBus = busseate.find((bus) => bus.id === itemId);

    if (!selectedBus) {
        alert("Bus not found");
        return;
    }

    // Save selected bus
    localStorage.setItem("selected-bus", JSON.stringify(selectedBus));

    // Go to passenger page first
    window.location.href = `./passenger.html?id=${itemId}`;
}


// ---------------- INITIAL LOAD ----------------
document.addEventListener("DOMContentLoaded", function () {
    re_render();
});
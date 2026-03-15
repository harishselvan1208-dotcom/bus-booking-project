
let busseate = [
    {
        id:1,
        h5:"NueGo",
        bus:"Bharat Benz AC Seater/Sleeper",
        berth:"10 Single Berth",
        time_1:"16:15",
        p_1:"Chennai",
        houres:"9h 20m",
        time_2:"01:35",
        p_2:"Coimbatore",
        price:"₹1,200",
        from:"₹499"
    },
    {
        id:2,
        h5:"NO 1 AIR Travels",
        bus:"Bharat Benz AC Seater/Sleeper",
        berth:"11 Single Berth",
        time_1:"16:15",
        p_1:"Chennai",
        houres:"9h 20m",
        time_2:"01:35",
        p_2:"Coimbatore",
        price:"₹1,200",
        from:"₹599"
    }
];

function re_render() {

    document.getElementById("bus_Card").innerHTML =
        busseate.map((item) => {

            return `
            <div class="bus-card">
                <h3>${item.h5}</h3>
                <p>${item.bus}</p>
                <p>${item.berth}</p>

                <div>
                    ${item.time_1} (${item.p_1}) 
                    → 
                    ${item.time_2} (${item.p_2})
                </div>

                <h4>From ${item.from}</h4>

                <button onclick="viewDetails(${item.id})">
                    Select Seats
                </button>
            </div>
            `;
        }).join("");
}

re_render();

function viewDetails(itemId) {

    // Find correct bus
    let selectedBus = busseate.find(bus => bus.id === itemId);

    // Safety check
    if (!selectedBus) {
        alert("Bus not found");
        return;
    }

    // Store selected bus
    localStorage.setItem("selected-bus", JSON.stringify(selectedBus));

    // Go to seat page
    window.location.href = `./seat_selection.html?id=${itemId}`;
}

let selectedBus = JSON.parse(localStorage.getItem("selected-bus"));

console.log(selectedBus);
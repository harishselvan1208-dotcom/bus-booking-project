

// ---------------- GET BUS ID ----------------
let getData = new URLSearchParams(window.location.search).get("id");

console.log("Bus ID:", getData);

let loggedEmail = JSON.parse(localStorage.getItem("user-data"));
let allUsers = JSON.parse(localStorage.getItem("userDatas")) || [];

let userDatas = allUsers.find(user => user.email === loggedEmail);

let userNameElement = document.getElementById("user-name");

if(userDatas && userNameElement){
    userNameElement.innerText = userDatas.name;
}

// ---------------- GET SELECTED BUS DETAILS ----------------
let selectedBus = JSON.parse(localStorage.getItem("selected-bus"));
console.log(selectedBus);


// ---------------- SEAT IMAGE ----------------
let availableImg = "https://s3.rdbuz.com/Images/seat/newLegends/responsive/sl_available.svg";
let selectedImg  = "https://s3.rdbuz.com/Images/seat/newLegends/responsive/sl_selected.svg";


// ---------------- SEAT DATA ----------------
let seatsLower = [
    {id:1, price:1300},
    {id:2, price:900},
    {id:3, price:1200},
    {id:4, price:899},
    {id:5, price:1700},
    {id:6, price:1200},
    {id:7, price:1100},
    {id:8, price:1000},
];

let seatsUpperData = [
    {id:101, price:1300},
    {id:102, price:900},
    {id:103, price:1200},
    {id:104, price:899},
    {id:105, price:1700},
    {id:106, price:1200},
    {id:107, price:1100},
    {id:108, price:1000},
];

let bookingseat = [];


// ---------------- RENDER FUNCTION ----------------
function renderSeats(){

    document.getElementById("lower-deck").innerHTML =
        seatsLower.map(s=>`
            <div style="margin:10px; display:inline-block; text-align:center;">
                <img 
                    src="${userDatas.booking.find(seat => seat.id === s.id) ? selectedImg : availableImg}"
                    width="40"
                    onclick="selectSeat(${s.id}, ${s.price})"
                    style="cursor:pointer;"
                >
                <div>Seat ${s.id}</div>
                <div>₹${s.price}</div>
            </div>
        `).join("");


    document.getElementById("upper-deck").innerHTML =
        seatsUpperData.map(s=>`
            <div style="margin:10px; display:inline-block; text-align:center;">
                <img 
                    src="${userDatas.booking.find(seat => seat.id === s.id) ? selectedImg : availableImg}"
                    width="40"
                    onclick="selectSeat(${s.id}, ${s.price})"
                    style="cursor:pointer;"
                >
                <div>Seat ${s.id}</div>
                <div>₹${s.price}</div>
            </div>
        `).join("");
};


// ---------------- SELECT SEAT ----------------
function selectSeat(id, price){

    let existing = userDatas.booking.find(s => s.id === id);

    if(existing){
        userDatas.booking = userDatas.booking.filter(s => s.id !== id);
    } 
    else {

        if(userDatas.booking.length >= 5){
            alert("Maximum 5 seats only allowed");
            return;
        }

        userDatas.booking.push({ id, price });
    }

    renderSeats();
    updateSummary();
}


// ---------------- UPDATE SUMMARY ----------------
function updateSummary(){

    if(userDatas.booking.length === 0){
        document.getElementById("selected-seats").innerText = "None";
        document.getElementById("total-amount").innerText = "₹0";
        return;
    }

    let seatNumbers = userDatas.booking.map(s => s.id).join(", ");
    let total = userDatas.booking.reduce((sum, seat) => sum + seat.price, 0);

    
    document.getElementById("bus-name").innerText = selectedBus.h5;
    document.getElementById("selected-seats").innerText = seatNumbers;
    document.getElementById("total-amount").innerText = "₹" + total;
}



// ---------------- CHECK DETAILS ----------------
function checkdetails(){

    if(userDatas.booking.length === 0){
        alert("Please select at least one seat");
        return;
    }

    let passengerData = JSON.parse(localStorage.getItem("passengerData")) || [];

    if(passengerData.length !== userDatas.booking.length){
        alert("Seat count must match passenger count");
        return;
    }

    if (!userDatas) {
        alert("User not logged in");
        return;
    }

    let bookingDetails = {
        busId: getData,
        busName: selectedBus.h5,
        route: `${selectedBus.p_1} → ${selectedBus.p_2}`,
        time: `${selectedBus.time_1} → ${selectedBus.time_2}`,
        seats: userDatas.booking.map(s => s.id),
        passengers: passengerData,
        total: userDatas.booking.reduce((sum, s) => sum + s.price, 0),
        bookingId: Date.now()
    };

    if(!userDatas.bookings){
        userDatas.bookings = [];
    }

    userDatas.bookings.push(bookingDetails);

    localStorage.setItem("userDatas", JSON.stringify(allUsers));

    alert("Booking Confirmed ✅");

    // //  Clear temporary seat selection
    // userDatas.booking = [];
    // localStorage.removeItem("passengerData");
    localStorage.setItem("userDatas", JSON.stringify(allUsers));

    //  Redirect after 1.5 sec
    setTimeout(() => {
        window.location.href = "./bus_search.html";
    }, 1000);
}





// ---------------- INITIAL LOAD ----------------
renderSeats();
updateSummary();
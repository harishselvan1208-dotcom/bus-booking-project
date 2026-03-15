
let getData = new URLSearchParams(window.location.search).get("id");

let bookingseat = [1,2,3,4,5];  


// ---------------- RENDER PASSENGER FORM ----------------
function renderPassengers() {

    document.getElementById("passenger-container").innerHTML =
        bookingseat.map((seat, index) => `
            <div>
                <h3>Passenger ${index+1} (Seat ${seat})</h3>
                <input type="text" class="name" placeholder="Name">
                <input type="number" class="age" placeholder="Age">
                <select class="gender">
                    <option value="">Select</option>
                    <option>Male</option>
                    <option>Female</option>
                </select>
            </div>
        `).join("");
}

// ---------------- CONTINUE FUNCTION ----------------
function continues(){

let names = document.getElementsByClassName("name");
let ages = document.getElementsByClassName("age");
let genders = document.getElementsByClassName("gender");

    let passengerData = [];
    let isAtLeastOneFilled = false;

    for(let i=0; i<bookingseat.length; i++){

        if(names[i].value !== "" && 
           ages[i].value !== "" && 
           genders[i].value !== ""){

            isAtLeastOneFilled = true;

            passengerData.push({
                seat: bookingseat[i],
                name: names[i].value,
                age: ages[i].value,
                gender: genders[i].value
            });
        }
    }

    if(!isAtLeastOneFilled){
        alert("Fill at least one passenger details");
        return;
    }

    // Save passenger data
    localStorage.setItem("passengerData", JSON.stringify(passengerData));

    //  Check if user already logged in
    let loggedUser = JSON.parse(localStorage.getItem("user-data"));

    if(loggedUser){
        // Already registered & logged in
        window.location.href = `./seat_selection.html?id=${getData}`;
    } else {
        // Not registered
        window.location.href = `./rejster1.html?id=${getData}`;
    }
}

renderPassengers();


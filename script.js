// Sample real bus data
const buses = [
    {
        name: "Sith Travels",
        from: "Chennai",
        to: "Madurai",
        type: "AC Sleeper",
        price: 899
    },
    {
        name: "Sara Travels",
        from: "Chennai",
        to: "Madurai",
        type: "Non-AC Seater",
        price: 499
    },
    {
        name: "SRM Travels",
        from: "Chennai",
        to: "Trichy",
        type: "AC Seater",
        price: 699
    },
    {
        name: "Resh Travels",
        from: "Alangulam",
        to: "Coimbatore",
        type: "AC Sleeper",
        price: 799
    },
    {
        name: "SPS Travels",
        from: "Alangulam",
        to: "Erode",
        type: "AC Sleeper",
        price: 799
    },
    {
        name: "Arthi Travels",
        from: "Coimbatore",
        to: "Alangulam",
        type: "AC Sleeper",
        price: 799
    }
];

// Search bus function
function searchBus() {

    const fromInput = document.getElementById("from").value.toLowerCase();
    const toInput = document.getElementById("to").value.toLowerCase();

    const filteredBuses = buses.filter(bus =>
        bus.from.toLowerCase() === fromInput &&
        bus.to.toLowerCase() === toInput
    );

    displayBuses(filteredBuses);
}

// Display buses
function displayBuses(busArray) {

    const busList = document.getElementById("busList");
    busList.innerHTML = "";

    if (busArray.length === 0) {
        busList.innerHTML = "<h3>No buses found</h3>";
        return;
    }

    busArray.forEach(bus => {
        busList.innerHTML += `
            <div class="bus-card">
                <div class="bus-info">
                    <h3>${bus.name}</h3>
                    <p>${bus.type}</p>
                    <p>₹${bus.price}</p>
                </div>
                <a href="seat.html">
        <button class="view-seat-btn">View Seats</button>
      </a>

            </div>
    `;
  });
}


const seats = document.querySelectorAll(
  ".seat.available, .sleeper-seat.available"
);
const countEl = document.getElementById("count");
const totalEl = document.getElementById("total");
const continueBtn = document.querySelector("button");

let selectedSeats = [];

// Seat click
seats.forEach(seat => {
  seat.addEventListener("click", () => {
    if (seat.classList.contains("selected")) {
      seat.classList.remove("selected");
      selectedSeats = selectedSeats.filter(s => s !== seat);
    } else {
      seat.classList.add("selected");
      selectedSeats.push(seat);
    }
    updateSummary();
  });
});

// Update count & total
function updateSummary() {
  let total = 0;

  selectedSeats.forEach(seat => {
    let price = seat.dataset.price;
    if (!price) {
      price = seat.innerText.replace("₹", "");
    }
    total += Number(price);
  });

  countEl.innerText = selectedSeats.length;
  totalEl.innerText = total;
}

// Continue button → BOOK seats
continueBtn.addEventListener("click", () => {
  if (selectedSeats.length === 0) {
    alert("Please select at least one seat");
    return;
  }

  selectedSeats.forEach(seat => {
    seat.classList.remove("available", "selected");
    seat.classList.add("booked");
    seat.innerText = "Sold";
  });

  selectedSeats = [];
  updateSummary();

  alert("Seats booked successfully ✅");
});











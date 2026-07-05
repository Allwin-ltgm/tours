const API_URL = "https://script.google.com/macros/s/AKfycbyJWFghRWItQGg7MxHFvhWNkgNo3ezLJoC5APpmO-h78dsh10aejOvu8Jrci-RpG9pFUw/exec";

let destinations = {};

fetch(API_URL)
.then(response => response.json())
.then(data => {

document.getElementById("totalBookings").innerText =
    data.length - 1;

let todayCount = 0;

const today =
    new Date().toISOString().split("T")[0];

const tbody =
    document.querySelector("#bookingTable tbody");

tbody.innerHTML = "";

data.slice(1).reverse().forEach(row => {

    const bookingDate =
        new Date(row[0])
        .toISOString()
        .split("T")[0];

    if (bookingDate === today) {
        todayCount++;
    }

    const destination = row[3];

    destinations[destination] =
        (destinations[destination] || 0) + 1;

    const tr = document.createElement("tr");

let popularDestination = "-";
let maxBookings = 0;

for (let destination in destinations) {
    if (destinations[destination] > maxBookings) {
        maxBookings = destinations[destination];
        popularDestination = destination;
    }
}

document.getElementById("popularDestination").innerText =
    popularDestination;

    tr.innerHTML = `
        <td>${row[1]}</td>
        <td>${row[2]}</td>
        <td>${row[3]}</td>
        <td>${row[4]}</td>
        <td>${row[5]}</td>
    `;

    tbody.appendChild(tr);

});

document.getElementById("todayBookings").innerText =
    todayCount;

const ctx =
    document.getElementById("bookingChart")
    .getContext("2d");

new Chart(ctx, {
    type: "bar",
    data: {
        labels: Object.keys(destinations),
        datasets: [{
            label: "Bookings",
            data: Object.values(destinations)
        }]
    },
    options: {
        responsive: true
    }
});

})
.catch(error => {
    console.error("Error:", error);
});

document
.getElementById("searchInput")
.addEventListener("keyup", function () {

    let value =
        this.value.toLowerCase();

    let rows =
        document.querySelectorAll(
            "#bookingTable tbody tr"
        );

    rows.forEach(row => {

        row.style.display =
            row.innerText
            .toLowerCase()
            .includes(value)
            ? ""
            : "none";

    });

});

document
.getElementById("exportBtn")
.addEventListener("click", function () {

    let csv = [];

    let rows =
        document.querySelectorAll("table tr");

    rows.forEach(row => {

        let cols =
            row.querySelectorAll("td,th");

        let rowData = [];

        cols.forEach(col => {
            rowData.push(col.innerText);
        });

        csv.push(rowData.join(","));

    });

    let blob = new Blob(
        [csv.join("\n")],
        { type: "text/csv" }
    );

    let a =
        document.createElement("a");

    a.href =
        URL.createObjectURL(blob);

    a.download =
        "AJ_Holidays_Bookings.csv";

    a.click();
  });

  document.getElementById("totalBookings").innerText =
data.length - 1;

document.getElementById("searchBox")
.addEventListener("keyup", function(){

const value =
this.value.toLowerCase();

document.querySelectorAll("tbody tr")
.forEach(row => {

row.style.display =
row.innerText.toLowerCase()
.includes(value)
? ""
: "none";

});

});

function updateStatus(button, status){

  const row = button.closest("tr");

  row.querySelector(".status").innerText = status;

}

alert(
"Thank you for booking with AJ Holidays!\n\nWe will contact you shortly."
);

function openSheet() {
  window.open("YOUR_GOOGLE_SHEET_LINK", "_blank");
}

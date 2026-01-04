function createRide() {
  const source = document.getElementById("source").value;
  const destination = document.getElementById("destination").value;
  const time = document.getElementById("time").value;
  const fare = document.getElementById("fare").value;
  const seats = document.getElementById("seats").value;

  if (!source || !destination || !time) {
    alert("Fill all fields");
    return;
  }

  db.collection("rides").add({
    source,
    destination,
    time,
    fare,
    seats
  })
  .then(() => {
    alert("Ride created successfully!");
    window.location.href = "rider.html";
  })
  .catch((error) => {
    alert("Error creating ride");
    console.error(error);
  });
}
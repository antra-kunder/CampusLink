const ridesDiv = document.getElementById("rides");

db.collection("rides").onSnapshot(snapshot => {
  ridesDiv.innerHTML = "";

  snapshot.forEach(doc => {
    const ride = doc.data();

    const div = document.createElement("div");
    div.className = "ride-card";

    div.innerHTML = `
      <p>
        <b>${ride.source}</b> → <b>${ride.destination}</b><br>
        ⏰ Time: ${ride.time} <br>
        💰 Fare: ₹${ride.fare} <br>
        💺 Seats Available: ${ride.seats}
      </p>

      <div style="display:flex; gap:10px;">
        <button onclick="joinRide()">Join</button>
        <button onclick="dismissRide(this)">Dismiss</button>
      </div>
      <hr>
    `;

    ridesDiv.appendChild(div);
  });
});

function joinRide() {
  alert("Ride joined successfully!");
}

function dismissRide(btn) {
  btn.parentElement.parentElement.remove();
}
// my-bookings.js
// Renders the list of bookings on my-bookings.html and lets the user cancel one.

async function renderBookings() {
  const container = document.getElementById("bookings-list");
  const bookings = await getBookings();
  const rooms = await getRooms();

  if (!bookings || bookings.length === 0) {
    container.innerHTML = "<p>No bookings yet. Go to 'Book a Room' to reserve one!</p>";
    return;
  }

  container.innerHTML = bookings
    .map((booking) => {
      const room = rooms.find((r) => r.id === booking.roomId);
      const roomName = room ? room.name : booking.roomId;

      return `
        <div class="booking-item">
          <div>
            <strong>${roomName}</strong> — ${booking.clubName}<br />
            <span>${booking.date} | ${booking.startTime} - ${booking.endTime}</span>
            ${booking.purpose ? `<br /><small>Purpose: ${booking.purpose}</small>` : ""}
          </div>
          <button class="cancel-btn" data-id="${booking.id}">Cancel</button>
        </div>
      `;
    })
    .join("");

  const cancelButtons = container.querySelectorAll(".cancel-btn");
  cancelButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const bookingId = button.dataset.id;
      handleCancelClick(bookingId);
    });
  });
}

async function handleCancelClick(bookingId) {
  await deleteBooking(bookingId);
  renderBookings();
}

document.addEventListener("DOMContentLoaded", renderBookings);
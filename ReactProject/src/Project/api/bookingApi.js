const BASE_URL = "http://localhost:1989/api/bookings";

export const createBooking = async (bookingData) => {
  const response = await fetch(BASE_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(bookingData),
  });

  if (!response.ok) {
    throw new Error("Backend error");
  }

  return response.json();
};

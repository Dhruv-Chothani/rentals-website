export const getBookings = () => {
  const bookings = localStorage.getItem('bookings');
  return bookings ? JSON.parse(bookings) : [];
};

export const saveBooking = (booking) => {
  const bookings = getBookings();
  const newBooking = {
    ...booking,
    id: Date.now(),
    createdAt: new Date().toISOString()
  };
  bookings.push(newBooking);
  localStorage.setItem('bookings', JSON.stringify(bookings));
  return newBooking;
};

export const deleteBooking = (bookingId) => {
  const bookings = getBookings();
  const filteredBookings = bookings.filter(b => b.id !== bookingId);
  localStorage.setItem('bookings', JSON.stringify(filteredBookings));
  return filteredBookings;
};

export const getUserListings = () => {
  const listings = localStorage.getItem('userListings');
  return listings ? JSON.parse(listings) : [];
};

export const saveUserListing = (listing) => {
  const listings = getUserListings();
  const newListing = {
    ...listing,
    id: Date.now(),
    createdAt: new Date().toISOString()
  };
  listings.push(newListing);
  localStorage.setItem('userListings', JSON.stringify(listings));
  return newListing;
};

export const deleteUserListing = (listingId) => {
  const listings = getUserListings();
  const filteredListings = listings.filter(l => l.id !== listingId);
  localStorage.setItem('userListings', JSON.stringify(filteredListings));
  return filteredListings;
};

export const getAllRentals = () => {
  const defaultRentals = JSON.parse(localStorage.getItem('defaultRentals'));
  const userListings = getUserListings();
  return [...(defaultRentals || []), ...userListings];
};

export const initializeDefaultRentals = (defaultRentals) => {
  if (!localStorage.getItem('defaultRentals')) {
    localStorage.setItem('defaultRentals', JSON.stringify(defaultRentals));
  }
};

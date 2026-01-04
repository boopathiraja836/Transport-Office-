

package com.example.Raja.Service;

import java.util.List;

import com.example.Raja.Model.Booking;



public interface BookingService{

    Booking saveBooking(Booking booking);

    List<Booking> getAllBookings();
}

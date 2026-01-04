
package com.example.Raja.Controller;



import org.springframework.web.bind.annotation.*;

import com.example.Raja.Model.Booking;
import com.example.Raja.Service.BookingService;






import java.util.List;

@RestController
@RequestMapping("/api/bookings")
 @CrossOrigin(origins ="http://localhost:5173")
public class BookingController {

    private final BookingService bookingService;

    public BookingController(BookingService bookingService) {
        this.bookingService = bookingService;
    }

    // CREATE booking
    @PostMapping
    public Booking createBooking(@RequestBody Booking booking) {
        return bookingService.saveBooking(booking);
    }

    // GET all bookings
    @GetMapping
    public List<Booking> getBookings() {
        return bookingService.getAllBookings();
    }
}

    



package com.example.Raja.Repository;


import org.springframework.data.jpa.repository.JpaRepository;

import com.example.Raja.Model.Booking;



public interface BookingRepository extends JpaRepository<Booking, Long> {
}


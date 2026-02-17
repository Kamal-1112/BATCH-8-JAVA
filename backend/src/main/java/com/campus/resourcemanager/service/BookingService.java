package com.campus.resourcemanager.service;

import com.campus.resourcemanager.model.Booking;
import com.campus.resourcemanager.model.User;
import com.campus.resourcemanager.repository.BookingRepository;
import com.campus.resourcemanager.security.SecurityUtils;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class BookingService {

    private final BookingRepository bookingRepository;
    private final SecurityUtils securityUtils;

    public BookingService(BookingRepository bookingRepository, SecurityUtils securityUtils) {
        this.bookingRepository = bookingRepository;
        this.securityUtils = securityUtils;
    }

    public List<Booking> getAllBookings() {
        return bookingRepository.findAll();
    }

    public List<Booking> getMyBookings() {
        User user = securityUtils.getCurrentUser();
        return bookingRepository.findByUser(user);
    }

    public Booking createBooking(Booking booking) {
        User user = securityUtils.getCurrentUser();
        booking.setUser(user);
        booking.setStatus(Booking.BookingStatus.PENDING);
        return bookingRepository.save(booking);
    }

    public Booking updateBookingStatus(Integer id, Booking.BookingStatus status, String reason) {
        Booking booking = bookingRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Booking not found"));
        booking.setStatus(status);
        if (reason != null) {
            booking.setRejectionReason(reason);
        }
        return bookingRepository.save(booking);
    }
}

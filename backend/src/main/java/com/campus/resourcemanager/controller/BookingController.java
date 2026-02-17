package com.campus.resourcemanager.controller;

import com.campus.resourcemanager.dto.ApiResponse;
import com.campus.resourcemanager.model.Booking;
import com.campus.resourcemanager.service.BookingService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/bookings")
public class BookingController {

    private final BookingService bookingService;

    public BookingController(BookingService bookingService) {
        this.bookingService = bookingService;
    }

    @GetMapping("/my")
    public ResponseEntity<ApiResponse<List<Booking>>> getMyBookings() {
        return ResponseEntity.ok(ApiResponse.success(bookingService.getMyBookings(), "My bookings retrieved"));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<Booking>> createBooking(@RequestBody Booking booking) {
        return ResponseEntity
                .ok(ApiResponse.success(bookingService.createBooking(booking), "Booking created successfully"));
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<Booking>>> getAllBookings() {
        return ResponseEntity.ok(ApiResponse.success(bookingService.getAllBookings(), "All bookings retrieved"));
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<ApiResponse<Booking>> updateBookingStatus(
            @PathVariable Integer id,
            @RequestParam Booking.BookingStatus status,
            @RequestParam(required = false) String reason) {
        return ResponseEntity.ok(
                ApiResponse.success(bookingService.updateBookingStatus(id, status, reason), "Booking status updated"));
    }
}

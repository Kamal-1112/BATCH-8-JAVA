package com.campus.resourcemanager.repository;

import com.campus.resourcemanager.model.Booking;
import com.campus.resourcemanager.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface BookingRepository extends JpaRepository<Booking, Integer> {
    List<Booking> findByUser(User user);
}

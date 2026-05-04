package com.society.maintenance.controller;

import com.society.maintenance.model.Announcement;
import com.society.maintenance.repository.AnnouncementRepository;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/announcements")
@CrossOrigin(origins = "*")
public class AnnouncementController {

    private final AnnouncementRepository announcementRepository;

    public AnnouncementController(AnnouncementRepository announcementRepository) {
        this.announcementRepository = announcementRepository;
    }

    @GetMapping
    public List<Announcement> getAnnouncements() {
        return announcementRepository.findAllByOrderByCreatedAtDesc();
    }

    @PostMapping
    public Announcement postAnnouncement(@RequestBody Announcement announcement) {
        return announcementRepository.save(announcement);
    }
}

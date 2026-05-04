package com.society.maintenance.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import java.util.List;

@Entity
@Table(name = "units")
@Getter
@Setter
public class Unit {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String flatNumber;
    private String block;

    @Enumerated(EnumType.STRING)
    private OccupancyStatus occupancyStatus;

    @OneToMany(mappedBy = "unit")
    private List<User> users;
}

package com.archnat.core.domain.model;
import jakarta.persistence.*;
import org.locationtech.jts.geom.Point;

@Entity
public class Observation {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private Point location; // Spatial Index 적용
    private String researchGrade; // casual, needs_id, research
    private boolean isEndangered;
}

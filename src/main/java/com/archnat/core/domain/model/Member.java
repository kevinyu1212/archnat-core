package com.archnat.core.domain.model;
import jakarta.persistence.*;
import lombok.Getter;

@Entity @Getter
public class Member {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String nickname;
    private String expertTier; // master, senior, junior
    private Long totalPoints;  // Animal Finance 누적 포인트
    private Integer speciesCount;
}

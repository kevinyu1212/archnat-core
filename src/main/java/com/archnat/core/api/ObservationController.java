package com.archnat.core.api;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/observations")
public class ObservationController {
    @GetMapping("/test")
    public String test() { return "Archnat API Active"; }
}

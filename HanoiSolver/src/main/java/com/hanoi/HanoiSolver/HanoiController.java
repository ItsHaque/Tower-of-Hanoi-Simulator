package com.hanoi.HanoiSolver;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@CrossOrigin
@RestController
public class HanoiController {
    @Autowired
    HanoiService service;
    @GetMapping("/api/solve")
    public List<Move> solve(@RequestParam int n){
        return service.serviceMethod(n);
    }
}
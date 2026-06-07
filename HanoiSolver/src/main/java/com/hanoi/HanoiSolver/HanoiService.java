package com.hanoi.HanoiSolver;

import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class HanoiService {

    @Autowired
    Solver solver;

    public List<Move> serviceMethod(int n){
        List<Move> moves= new ArrayList<>();
        solver.solverMethod(n, "A", "B", "C", moves);
        return moves;
    }

}

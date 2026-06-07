package com.hanoi.HanoiSolver;

import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class Solver {

    public void solverMethod(int n, String source, String helper, String destination, List<Move> moves){
        if(n==1){
            moves.add(new Move(n, source, destination));
            return;
        }
        solverMethod(n-1, source, destination, helper, moves);
        moves.add(new Move(n, source, destination));
        solverMethod(n-1, helper, source, destination, moves);
    }

}

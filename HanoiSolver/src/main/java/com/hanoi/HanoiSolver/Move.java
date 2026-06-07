package com.hanoi.HanoiSolver;

public class Move {
    private int disk;
    private String source, destination;

    public Move(int disk, String source, String destination){
        this.disk = disk;
        this.source = source;
        this.destination = destination;
    }

    public int getDisk(){
        return this.disk;
    }

    public String getSource(){
        return this.source;
    }

    public String getDestination(){
        return this.destination;
    }
}

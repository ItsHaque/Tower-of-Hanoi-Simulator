
class Stack {
    constructor(){
        this.items =[];
    }

    push(element){
        this.items.push(element);
    }

    pop(){
        if(this.isEmpty()) return "Stack is empty";
        return this.items.pop();
    }

    peek(){
        if(this.isEmpty()) return "Stack is empty";
        return this.items[this.items.length-1];
    }

    isEmpty(){
        return this.items.length ===0;
    }

    clear(){
        this.items=[];
    }
}

const poleA = new Stack();
const poleB = new Stack();
const poleC = new Stack();

const poles = {A:poleA, B:poleB, C:poleC};

// function applyMove(move){//initial applyMove function
//     if(move.getSource() === "A"){
//         poleA.pop();
//         if(move.getDestination() === "B") poleB.push(move.getDisk());
//         else poleC.push(move.getDisk());
//     }
//     else if(move.getSource() === "B"){
//         poleB.pop();
//         if(move.getDestination() === "A") poleA.push(move.getDisk());
//         else poleC.push(move.getDisk());
//     }
//     else{
//         poleC.pop();
//         if(move.getDestination() === "A") poleA.push(move.getDisk());
//         else poleB.push(move.getDisk());
//     }
// }

function applyMove(move){//optimized version
    poles[move.destination].push(poles[move.source].pop());
    return;
}


function render(){
    const A = document.getElementById("disks-A");
    A.innerHTML = "";
    for(let i = poleA.items.length-1; i>=0; --i){
        let disk = poleA.items[i];
        const div = document.createElement("div");
        div.style.backgroundColor = `rgb(${disk*5}, 127, 255)`;
        div.style.width = `${disk*10}px`;
        div.style.height = `10px`;
        A.appendChild(div);
    };
    
    const B =document.getElementById("disks-B");
    B.innerHTML = "";
    for(let i = poleB.items.length-1; i>=0; --i){
        let disk = poleB.items[i];
        const div = document.createElement("div");
        div.style.backgroundColor = `rgb(${disk*5},127,255)`;
        div.style.width = `${disk * 10}px`;
        div.style.height = `10px`;
        B.appendChild(div);
    };

    const C = document.getElementById("disks-C");
    C.innerHTML = "";
    for(let i = poleC.items.length-1; i>=0; --i) {
        let disk = poleC.items[i];
        const div = document.createElement("div");
        div.style.backgroundColor = `rgb(${disk*5},127,255)`;
        div.style.width = `${disk*10}px`;
        div.style.height = `10px`;
        C.appendChild(div);
    };
}

document.getElementById("enter_button").addEventListener("click", function(){
    const n =document.getElementById("number_of_disks").value;

    poleA.clear();
    poleB.clear();
    poleC.clear();
    for (let index = n-1; index >= 0; index--) {
        poleA.push(index+1);
    }

    render();

    fetch("http://localhost:8080/api/solve?n=" +n)
        .then(response => response.json())
        .then(moves => {
            console.log(moves);
            moves.forEach((move, index) => {
                            setTimeout(() => {
                                applyMove(move);
                                render();
                            }, 1000 * (index+1));
                        });
        });
});


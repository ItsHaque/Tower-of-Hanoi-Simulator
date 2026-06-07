


document.getElementById("enter_button").addEventListener("click", function(){
    const n =document.getElementById("number_of_disks").value;
    
    fetch("http://localhost:8080/api/solve?n=" +n)
        .then(response => response.json())
        .then(data => {
            console.log(data);
        });
});
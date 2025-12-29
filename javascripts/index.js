console.log("I am index file");
var today = new Date();
console.log(today);
//setTimeout(myFunction, 5000);
function myFunction(){
 console.log("This is A test");
}
//setInterval(myFunction, 5000);

function addMe(){
    alert("You have clicked me");
}

function showText(){
    var thediv = document.getElementById("mydiv");
    thediv.innerHTML="This is clicked text";
}
let person = {
    'firstname' : 'Anisur Rahman',
    'lastname' : 'Abdul Sattar'
}
console.log(person.firstname);
let fuji = ['kam', 'jam', 'lichu', 'kola'];
console.log(fuji);
fuji.push('bangi');
console.log(fuji);
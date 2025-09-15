
let nameinput = document.querySelector("#nameinput")
let  emailinput = document.querySelector("#emailinput")
let  phoneinput = document.querySelector("#phoneinput")
let ageinput = document.querySelector("#ageinput")

const nameregex = /^[A-Za-z]{8,12}$/;
const emailregex = /^[a-zA-Z0-9._]{6,30}@gmail\.com$/;
const phoneregex = /^(?:\+92|0092|92)?3[0-9]{9}$/;
const ageregex = /^(100|[1-9][0-9]?)$/;

function userInfo(){
if(nameregex.test()){
nameinput.value
Swal.fire({
  title: "Name is correct",
  text: "You clicked the button!",
  icon: "success"
});



}else{
Swal.fire({
  icon: "error",
  title: "Oops...",
  text: "Something went wrong!",
});


}

}

console.log(userInfo())
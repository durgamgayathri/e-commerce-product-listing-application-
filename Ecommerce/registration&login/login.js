document.getElementById("formContainer").addEventListener("submit",(e)=>{
e.preventDefault();
let email=document.getElementById("email").value;
let password=document.getElementById("password").value;

let userData=JSON.parse(localStorage.getItem("userData"));

if(userData.email==email && userData.password==password){
    window.location.href="../home/home.html";
}else{
    alert("Invalid Login!!");
    window.location.href="./login.html"
}
})
document.getElementById("formContainer").addEventListener("submit",(e)=> {
    e.preventDefault();
let name = document.getElementById("name").value;
let password = document.getElementById("password").value;
let email =  document.getElementById("email").value;
let mobile = document.getElementById("mobile").value;
// console.log(name,password,moble,email);

let formData = {
    name: name,
    email: email,
    mobile: mobile,
    password: password,
};

localStorage.setItem("userData",JSON.stringify(formData));
window.location.href="./login.html"
});
const navbar = document.querySelector(".navbar");

const menuBtn = document.querySelector(".menu-btn");

const navLinks = document.querySelector(".nav-links");

const links = document.querySelectorAll(".nav-links a");

const scrollBtn = document.getElementById("scrollTop");

const sections = document.querySelectorAll("section");


menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("active");

});


links.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

    });

});


window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {

        navbar.style.background = "#0f172a";

        navbar.style.boxShadow = "0 10px 30px rgba(0,0,0,.15)";

    }

    else {

        navbar.style.background = "transparent";

        navbar.style.boxShadow = "none";

    }

});


window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        scrollBtn.classList.add("show");

    }

    else {

        scrollBtn.classList.remove("show");

    }

});



scrollBtn.addEventListener("click", () => {

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});


window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        const sectionHeight = section.clientHeight;

        if(window.scrollY >= sectionTop){

            current = section.getAttribute("id");

        }

    });

    links.forEach(link => {

        link.classList.remove("active");

        if(link.getAttribute("href") === "#" + current){

            link.classList.add("active");

        }

    });

});


const form = document.getElementById("contactForm");

const fullName = document.getElementById("name");
const email = document.getElementById("email");
const message = document.getElementById("message");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const messageError = document.getElementById("messageError");


const nameRegex = /^[A-Za-z\s]{3,50}$/;

const emailRegex =
/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;


function showError(input,errorElement,message){

    errorElement.textContent = message;

    input.style.borderColor="#ef4444";

}


function showSuccess(input,errorElement){

    errorElement.textContent="";

    input.style.borderColor="#22c55e";

}


function validateName(){

    const value = fullName.value.trim();

    if(value===""){

        showError(fullName,nameError,"Full name is required.");

        return false;

    }

    if(!nameRegex.test(value)){

        showError(

            fullName,

            nameError,

            "Name must contain only letters and at least 3 characters."

        );

        return false;

    }

    showSuccess(fullName,nameError);

    return true;

}


function validateEmail(){

    const value=email.value.trim();

    if(value===""){

        showError(email,emailError,"Email is required.");

        return false;

    }

    if(!emailRegex.test(value)){

        showError(

            email,

            emailError,

            "Please enter a valid email."

        );

        return false;

    }

    showSuccess(email,emailError);

    return true;

}


function validateMessage(){

    const value = message.value.trim();

    if(value===""){

        showError(

            message,

            messageError,

            "Message is required."

        );

        return false;

    }

    if(value.length<20){

        showError(

            message,

            messageError,

            "Message must be at least 20 characters."

        );

        return false;

    }

    showSuccess(message,messageError);

    return true;

}



fullName.addEventListener("input",validateName);

email.addEventListener("input",validateEmail);

message.addEventListener("input",validateMessage);


form.addEventListener("submit",function(e){

    e.preventDefault();

    const isNameValid=validateName();

    const isEmailValid=validateEmail();

    const isMessageValid=validateMessage();

    if(

        isNameValid &&

        isEmailValid &&

        isMessageValid

    ){

        alert("Message sent successfully!");

        form.reset();

        fullName.style.borderColor="";

        email.style.borderColor="";

        message.style.borderColor="";

    }

});
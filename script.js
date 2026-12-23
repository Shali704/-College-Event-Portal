// function to Events

function scrollToEvents(){
    document.getElementById("event").scrollIntoView({
        behavior:"smooth"
    });
}

// Select Event
function registerEvent(eventName){
    document.getElementById("event").value=eventName;

    document.getElementById("registration").scrollIntoView({
        behavior:"smooth"
    });
}

// Registration Form
document.getElementById("registrationForm").addEventListener("submit",function(e){
    
    e.preventDefault();

    let name=document.getElementById("name").value;
    let event=document.getElementById("event").value;

    document.getElementById("message").innerHTML="Thank you" + name +"! Your registration for " + event +" is successful.";

    this.reset();
});

// Contact Form
document.getElementById("contactForm").addEventListener("submit",function(e){
    e.preventDefault();

    alert("Thank you ! Your message has been submitted");

    this.reset();
});
/*=========================================
        TYPING ANIMATION
=========================================*/

var typed = new Typed("#typing", {

    strings: [
        "Java Developer",
        "AI Enthusiast",
        "Full Stack Developer",
        "Data Science Learner",
        "AWS Certified"
    ],

    typeSpeed: 70,
    backSpeed: 50,
    backDelay: 1500,
    loop: true

});


/*=========================================
        SCROLL PROGRESS BAR
=========================================*/

window.addEventListener("scroll", () => {

    let scrollTop = document.documentElement.scrollTop;

    let scrollHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    let progress = (scrollTop / scrollHeight) * 100;

    document.getElementById("progressBar").style.width =
        progress + "%";

});


/*=========================================
        STICKY HEADER
=========================================*/

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if(window.scrollY > 60){

        header.classList.add("sticky");

    }

    else{

        header.classList.remove("sticky");

    }

});


/*=========================================
        ACTIVE NAVBAR LINKS
=========================================*/

let sections = document.querySelectorAll("section");

let navLinks = document.querySelectorAll("nav a");

window.onscroll = () => {

    sections.forEach(sec => {

        let top = window.scrollY;

        let offset = sec.offsetTop - 180;

        let height = sec.offsetHeight;

        let id = sec.getAttribute("id");

        if(top >= offset && top < offset + height){

            navLinks.forEach(link => {

                link.classList.remove("active");

            });

            document.querySelector("nav a[href*="+id+"]")
            ?.classList.add("active");

        }

    });

};


/*=========================================
        SMOOTH SCROLL
=========================================*/

document.querySelectorAll('nav a').forEach(anchor=>{

anchor.addEventListener("click",function(e){

e.preventDefault();

document.querySelector(this.getAttribute("href"))
.scrollIntoView({

behavior:"smooth"

});

});

});


/*=========================================
        BUTTON HOVER EFFECT
=========================================*/

const buttons=document.querySelectorAll(".btn,.btn2");

buttons.forEach(btn=>{

btn.addEventListener("mouseenter",()=>{

btn.style.transform="scale(1.05)";

});

btn.addEventListener("mouseleave",()=>{

btn.style.transform="scale(1)";

});

});


/*=========================================
        PROJECT CARD HOVER
=========================================*/

const cards=document.querySelectorAll(".project-card");

cards.forEach(card=>{

card.addEventListener("mouseenter",()=>{

card.style.transform="translateY(-12px)";

});

card.addEventListener("mouseleave",()=>{

card.style.transform="translateY(0px)";

});

});


/*=========================================
        SKILL CARD HOVER
=========================================*/

const skillCards=document.querySelectorAll(".skill-card");

skillCards.forEach(card=>{

card.addEventListener("mouseenter",()=>{

card.style.transform="translateY(-10px)";

});

card.addEventListener("mouseleave",()=>{

card.style.transform="translateY(0px)";

});

});
/*=========================================
        MOBILE MENU
=========================================*/

const menuBtn = document.querySelector(".menu-btn");
const nav = document.querySelector("nav");

menuBtn.addEventListener("click", () => {

    nav.classList.toggle("show");

});

document.querySelectorAll("nav a").forEach(link => {

    link.addEventListener("click", () => {

        nav.classList.remove("show");

    });

});


/*=========================================
        SCROLL REVEAL
=========================================*/

const revealElements = document.querySelectorAll(

".title,.about-text,.skill-card,.project-card,.certificate-card,.education-card,.contact-container"

);

function reveal(){

    revealElements.forEach(el=>{

        const windowHeight=window.innerHeight;

        const revealTop=el.getBoundingClientRect().top;

        const revealPoint=120;

        if(revealTop < windowHeight-revealPoint){

            el.classList.add("activeReveal");

        }

    });

}

window.addEventListener("scroll",reveal);

reveal();


/*=========================================
        PROFILE IMAGE GLOW
=========================================*/

const profile=document.querySelector(".circle");

if(profile){

profile.addEventListener("mouseenter",()=>{

profile.style.boxShadow="0 0 80px #7c3aed";

});

profile.addEventListener("mouseleave",()=>{

profile.style.boxShadow="0 0 50px rgba(124,58,237,.5)";

});

}


/*=========================================
        BACK TO TOP BUTTON
=========================================*/

const topBtn=document.createElement("button");

topBtn.innerHTML="↑";

topBtn.classList.add("topBtn");

document.body.appendChild(topBtn);

window.addEventListener("scroll",()=>{

if(window.scrollY>500){

topBtn.classList.add("showTop");

}

else{

topBtn.classList.remove("showTop");

}

});

topBtn.addEventListener("click",()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

});


/*=========================================
        CONTACT FORM
=========================================*/

const form=document.querySelector("form");

if(form){

form.addEventListener("submit",(e)=>{

e.preventDefault();

const name=form.querySelector('input[type="text"]').value.trim();

const email=form.querySelector('input[type="email"]').value.trim();

const message=form.querySelector("textarea").value.trim();

if(name==""||email==""||message==""){

alert("Please fill all fields.");

return;

}

alert("Thank you! Your message has been received.");

form.reset();

});

}


/*=========================================
        PARALLAX EFFECT
=========================================*/

window.addEventListener("mousemove",(e)=>{

const x=(window.innerWidth/2-e.pageX)/60;

const y=(window.innerHeight/2-e.pageY)/60;

document.querySelector(".hero-image").style.transform=

`translate(${x}px,${y}px)`;

});


/*=========================================
        RANDOM FLOATING SHAPES
=========================================*/

for(let i=0;i<18;i++){

const span=document.createElement("span");

span.classList.add("shape");

span.style.left=Math.random()*100+"vw";

span.style.animationDuration=

8+Math.random()*10+"s";

span.style.animationDelay=

Math.random()*5+"s";

document.body.appendChild(span);

}
/*=========================================
        LOADING SCREEN
=========================================*/

window.addEventListener("load",()=>{

const loader=document.querySelector(".loader");

if(loader){

loader.style.opacity="0";

setTimeout(()=>{

loader.style.display="none";

},600);

}

});


/*=========================================
        PROJECT CARD TILT EFFECT
=========================================*/

const tiltCards=document.querySelectorAll(".project-card");

tiltCards.forEach(card=>{

card.addEventListener("mousemove",(e)=>{

const rect=card.getBoundingClientRect();

const x=e.clientX-rect.left;

const y=e.clientY-rect.top;

const rotateY=((x/rect.width)-0.5)*18;

const rotateX=((y/rect.height)-0.5)*-18;

card.style.transform=

`perspective(1000px)
rotateX(${rotateX}deg)
rotateY(${rotateY}deg)
scale(1.04)`;

});

card.addEventListener("mouseleave",()=>{

card.style.transform=

"perspective(1000px) rotateX(0) rotateY(0) scale(1)";

});

});


/*=========================================
        MOUSE GLOW
=========================================*/

const glow=document.createElement("div");

glow.classList.add("cursorGlow");

document.body.appendChild(glow);

window.addEventListener("mousemove",(e)=>{

glow.style.left=e.clientX+"px";

glow.style.top=e.clientY+"px";

});


/*=========================================
        HERO FADE
=========================================*/

const hero=document.querySelector(".hero-content");

window.addEventListener("scroll",()=>{

let value=window.scrollY;

hero.style.opacity=1-value/600;

hero.style.transform=

`translateY(${value*0.3}px)`;

});


/*=========================================
        BUTTON RIPPLE EFFECT
=========================================*/

const rippleButtons=document.querySelectorAll(".btn,.btn2");

rippleButtons.forEach(btn=>{

btn.addEventListener("click",function(e){

const ripple=document.createElement("span");

ripple.classList.add("ripple");

const rect=this.getBoundingClientRect();

ripple.style.left=e.clientX-rect.left+"px";

ripple.style.top=e.clientY-rect.top+"px";

this.appendChild(ripple);

setTimeout(()=>{

ripple.remove();

},700);

});

});


/*=========================================
        PROFILE IMAGE POP
=========================================*/

const profileImg=document.querySelector(".circle img");

if(profileImg){

profileImg.addEventListener("mouseenter",()=>{

profileImg.style.transform="scale(1.05)";

});

profileImg.addEventListener("mouseleave",()=>{

profileImg.style.transform="scale(1)";

});

}


/*=========================================
        PAGE TITLE CHANGE
=========================================*/

document.addEventListener("visibilitychange",()=>{

if(document.hidden){

document.title="Come Back 👋";

}

else{

document.title="Geethika | Portfolio";

}

});


/*=========================================
        FOOTER YEAR
=========================================*/

const footer=document.querySelector("footer p:last-child");

if(footer){

footer.innerHTML=

"© "+new Date().getFullYear()+" Geethika Viswanadharao. All Rights Reserved.";

}


/*=========================================
        CONSOLE MESSAGE
=========================================*/

console.log("%cWelcome Recruiter! 👋",

"color:#fff;background:#7c3aed;padding:10px;border-radius:10px;font-size:18px;");

console.log("Designed & Developed by Geethika Viswanadharao");

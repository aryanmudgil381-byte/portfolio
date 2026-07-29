/*==================================================
            PORTFOLIO JAVASCRIPT
            Part 1
==================================================*/

"use strict";

/*==============================================
            DOM Elements
==============================================*/

const header = document.querySelector("header");

const navbar = document.querySelector(".navbar");

const navLinks = document.querySelectorAll(".navbar a");

const menuBtn = document.querySelector("#menu-btn");

const heroSection = document.querySelector("#home");

const sections = document.querySelectorAll("section");

const scrollTopBtn = document.querySelector(".back-to-top");

const body = document.body;



/*==============================================
            Mobile Navigation
==============================================*/

if(menuBtn){

    menuBtn.addEventListener("click",()=>{

        menuBtn.classList.toggle("active");

        navbar.classList.toggle("active");

        body.classList.toggle("menu-open");

    });

}



/*==============================================
        Close Menu After Clicking Link
==============================================*/

navLinks.forEach(link=>{

    link.addEventListener("click",()=>{

        navbar.classList.remove("active");

        menuBtn.classList.remove("active");

        body.classList.remove("menu-open");

    });

});



/*==============================================
            Smooth Scrolling
==============================================*/

navLinks.forEach(link=>{

    link.addEventListener("click",function(e){

        const targetID=this.getAttribute("href");

        if(!targetID.startsWith("#")) return;

        e.preventDefault();

        const target=document.querySelector(targetID);

        if(target){

            window.scrollTo({

                top:target.offsetTop-80,

                behavior:"smooth"

            });

        }

    });

});



/*==============================================
            Sticky Header
==============================================*/

function stickyHeader(){

    if(window.scrollY>80){

        header.classList.add("sticky");

    }

    else{

        header.classList.remove("sticky");

    }

}


window.addEventListener("scroll",stickyHeader);



/*==============================================
        Active Navigation Highlight
==============================================*/

function activeMenu(){

    let current="";

    sections.forEach(section=>{

        const sectionTop=section.offsetTop-150;

        const sectionHeight=section.offsetHeight;

        if(window.scrollY>=sectionTop){

            current=section.getAttribute("id");

        }

    });

    navLinks.forEach(link=>{

        link.classList.remove("active");

        if(link.getAttribute("href")==="#" + current){

            link.classList.add("active");

        }

    });

}


window.addEventListener("scroll",activeMenu);



/*==============================================
        Scroll To Top Button
==============================================*/

function toggleScrollButton(){

    if(!scrollTopBtn) return;

    if(window.scrollY>500){

        scrollTopBtn.classList.add("show");

    }

    else{

        scrollTopBtn.classList.remove("show");

    }

}


window.addEventListener("scroll",toggleScrollButton);



if(scrollTopBtn){

    scrollTopBtn.addEventListener("click",()=>{

        window.scrollTo({

            top:0,

            behavior:"smooth"

        });

    });

}



/*==============================================
            Window Loaded
==============================================*/

window.addEventListener("load",()=>{

    stickyHeader();

    activeMenu();

    toggleScrollButton();

});

/*==================================================
            PORTFOLIO JAVASCRIPT
                Part 2
==================================================*/

/*==============================================
            Scroll Progress Bar
==============================================*/

const progressBar = document.querySelector(".scroll-progress");

function updateScrollProgress() {

    if (!progressBar) return;

    const scrollTop = window.scrollY;

    const documentHeight =
        document.documentElement.scrollHeight - window.innerHeight;

    const progress = (scrollTop / documentHeight) * 100;

    progressBar.style.width = progress + "%";

}

window.addEventListener("scroll", updateScrollProgress);



/*==============================================
            Dark Mode Toggle
==============================================*/

const themeToggle = document.querySelector("#theme-toggle");

const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "light") {

    document.body.classList.add("light-mode");

}

if (themeToggle) {

    themeToggle.addEventListener("click", () => {

        document.body.classList.toggle("light-mode");

        if (document.body.classList.contains("light-mode")) {

            localStorage.setItem("portfolio-theme", "light");

        }

        else {

            localStorage.setItem("portfolio-theme", "dark");

        }

    });

}



/*==============================================
            Typing Animation
==============================================*/

const typingElement = document.querySelector(".typing");

const typingTexts = [

    "Full Stack Developer",

    "Frontend Developer",

    "Backend Developer",

    "Problem Solver",

    "UI / UX Enthusiast"

];

let typingIndex = 0;

let characterIndex = 0;

let deleting = false;

function typingEffect() {

    if (!typingElement) return;

    const currentText = typingTexts[typingIndex];

    if (!deleting) {

        typingElement.textContent =
            currentText.substring(0, characterIndex);

        characterIndex++;

        if (characterIndex > currentText.length) {

            deleting = true;

            setTimeout(typingEffect, 1200);

            return;

        }

    }

    else {

        typingElement.textContent =
            currentText.substring(0, characterIndex);

        characterIndex--;

        if (characterIndex < 0) {

            deleting = false;

            typingIndex++;

            if (typingIndex >= typingTexts.length) {

                typingIndex = 0;

            }

        }

    }

    setTimeout(typingEffect, deleting ? 50 : 100);

}

typingEffect();



/*==============================================
        Hero Button Hover Animation
==============================================*/

const heroButtons = document.querySelectorAll(".hero-buttons .btn");

heroButtons.forEach(button => {

    button.addEventListener("mouseenter", () => {

        button.style.transform = "translateY(-6px) scale(1.03)";

    });

    button.addEventListener("mouseleave", () => {

        button.style.transform = "";

    });

});



/*==============================================
        Navbar Background Animation
==============================================*/

function navbarAnimation() {

    if (!header) return;

    if (window.scrollY > 100) {

        header.style.backdropFilter = "blur(16px)";

        header.style.background =
            "rgba(15,23,42,.92)";

    }

    else {

        header.style.backdropFilter = "blur(10px)";

        header.style.background =
            "rgba(15,23,42,.75)";

    }

}

window.addEventListener("scroll", navbarAnimation);



/*==============================================
            Cursor Glow Effect
==============================================*/

const cursorGlow = document.createElement("div");

cursorGlow.className = "cursor-glow";

document.body.appendChild(cursorGlow);

window.addEventListener("mousemove", (event) => {

    cursorGlow.style.left = event.clientX + "px";

    cursorGlow.style.top = event.clientY + "px";

});



/*==============================================
            Initialize
==============================================*/

window.addEventListener("load", () => {

    updateScrollProgress();

    navbarAnimation();

});

/*==================================================
            PORTFOLIO JAVASCRIPT
                    Part 3
==================================================*/

/*==============================================
        Scroll Reveal Animations
==============================================*/

const revealElements = document.querySelectorAll(

    ".fade-up, .fade-left, .fade-right, .zoom-in"

);

const revealObserver = new IntersectionObserver(

    (entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("active");

                revealObserver.unobserve(entry.target);

            }

        });

    },

    {

        threshold:0.15,

        rootMargin:"0px 0px -80px 0px"

    }

);


revealElements.forEach(element=>{

    revealObserver.observe(element);

});



/*==============================================
        Generic Section Animation
==============================================*/

const animatedSections = document.querySelectorAll(

    ".about, .skills, .education, .experience, .journey, .services, .projects, .resume, .contact"

);


const sectionObserver = new IntersectionObserver(

(entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("section-visible");

        }

    });

},

{

    threshold:0.2

}

);


animatedSections.forEach(section=>{

    sectionObserver.observe(section);

});



/*==============================================
        Skill Progress Animation
==============================================*/

const skillSection=document.querySelector(".skills");

const skillBars=document.querySelectorAll(".skill-progress span");

let skillsAnimated=false;


function animateSkillBars(){

    if(skillsAnimated) return;

    skillBars.forEach(bar=>{

        const width=bar.style.width;

        bar.style.width="0";

        setTimeout(()=>{

            bar.style.width=width;

        },200);

    });

    skillsAnimated=true;

}


const skillObserver=new IntersectionObserver(

(entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            animateSkillBars();

        }

    });

},

{

    threshold:.35

}

);


if(skillSection){

    skillObserver.observe(skillSection);

}



/*==============================================
        Education Timeline Animation
==============================================*/

const timelineItems=document.querySelectorAll(".timeline-item");


const timelineObserver=new IntersectionObserver(

(entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("active");

        }

    });

},

{

    threshold:.25

}

);


timelineItems.forEach(item=>{

    timelineObserver.observe(item);

});



/*==============================================
        Experience Cards Animation
==============================================*/

const experienceCards=document.querySelectorAll(".experience-card");


const experienceObserver=new IntersectionObserver(

(entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("active");

        }

    });

},

{

    threshold:.2

}

);


experienceCards.forEach(card=>{

    experienceObserver.observe(card);

});



/*==============================================
        Journey Cards Animation
==============================================*/

const journeyCards=document.querySelectorAll(".journey-card");


const journeyObserver=new IntersectionObserver(

(entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("active");

        }

    });

},

{

    threshold:.2

}

);


journeyCards.forEach(card=>{

    journeyObserver.observe(card);

});



/*==============================================
        Service Cards Animation
==============================================*/

const serviceCards=document.querySelectorAll(".service-card");


const serviceObserver=new IntersectionObserver(

(entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("active");

        }

    });

},

{

    threshold:.2

}

);


serviceCards.forEach(card=>{

    serviceObserver.observe(card);

});



/*==============================================
        Project Cards Animation
==============================================*/

const projectCards=document.querySelectorAll(".project-card");


const projectObserver=new IntersectionObserver(

(entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("active");

        }

    });

},

{

    threshold:.2

}

);


projectCards.forEach(card=>{

    projectObserver.observe(card);

});



/*==============================================
        Resume Cards Animation
==============================================*/

const resumeCards=document.querySelectorAll(".resume-card");


const resumeObserver=new IntersectionObserver(

(entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("active");

        }

    });

},

{

    threshold:.2

}

);


resumeCards.forEach(card=>{

    resumeObserver.observe(card);

});



/*==============================================
        Contact Animation
==============================================*/

const contactSection=document.querySelector(".contact");


const contactObserver=new IntersectionObserver(

(entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("active");

        }

    });

},

{

    threshold:.25

}

);


if(contactSection){

    contactObserver.observe(contactSection);

}

/*==================================================
            PORTFOLIO JAVASCRIPT
                    Part 4
==================================================*/

/*==============================================
            Statistics Counter
==============================================*/

const counters = document.querySelectorAll(".counter");

let counterStarted = false;

function animateCounter(counter){

    const target = Number(counter.dataset.target);

    const duration = 2000;

    const increment = target / (duration / 16);

    let current = 0;

    function update(){

        current += increment;

        if(current >= target){

            counter.textContent = target;

            return;

        }

        counter.textContent = Math.floor(current);

        requestAnimationFrame(update);

    }

    update();

}


const statsSection = document.querySelector(".stats");

const statsObserver = new IntersectionObserver(

(entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting && !counterStarted){

            counters.forEach(counter=>{

                animateCounter(counter);

            });

            counterStarted = true;

        }

    });

},

{

    threshold:0.4

}

);


if(statsSection){

    statsObserver.observe(statsSection);

}



/*==============================================
            Project Filtering
==============================================*/

const filterButtons = document.querySelectorAll(".filter-btn");

const projectItems = document.querySelectorAll(".project-card");


filterButtons.forEach(button=>{

    button.addEventListener("click",()=>{

        filterButtons.forEach(btn=>{

            btn.classList.remove("active");

        });

        button.classList.add("active");

        const filter = button.dataset.filter;

        projectItems.forEach(card=>{

            const category = card.dataset.category;

            if(filter === "all"){

                card.style.display = "block";

                setTimeout(()=>{

                    card.style.opacity = "1";

                    card.style.transform = "scale(1)";

                },50);

            }

            else if(category === filter){

                card.style.display = "block";

                setTimeout(()=>{

                    card.style.opacity = "1";

                    card.style.transform = "scale(1)";

                },50);

            }

            else{

                card.style.opacity = "0";

                card.style.transform = "scale(.9)";

                setTimeout(()=>{

                    card.style.display = "none";

                },300);

            }

        });

    });

});



/*==============================================
            Project Search
==============================================*/

const projectSearch = document.querySelector("#project-search");

if(projectSearch){

    projectSearch.addEventListener("keyup",()=>{

        const value = projectSearch.value.toLowerCase();

        projectItems.forEach(project=>{

            const text = project.innerText.toLowerCase();

            if(text.includes(value)){

                project.style.display = "block";

            }

            else{

                project.style.display = "none";

            }

        });

    });

}



/*==============================================
            Project Hover Tilt
==============================================*/

projectItems.forEach(card=>{

    card.addEventListener("mousemove",(e)=>{

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;

        const y = e.clientY - rect.top;

        const rotateY = (x / rect.width - 0.5) * 12;

        const rotateX = (0.5 - y / rect.height) * 12;

        card.style.transform =

        `perspective(900px)
         rotateX(${rotateX}deg)
         rotateY(${rotateY}deg)
         translateY(-8px)`;

    });

    card.addEventListener("mouseleave",()=>{

        card.style.transform = "";

    });

});



/*==============================================
            Auto Project Fade
==============================================*/

projectItems.forEach((card,index)=>{

    card.style.animationDelay = `${index * 0.15}s`;

});



/*==============================================
        Portfolio Statistics Animation
==============================================*/

const statCards = document.querySelectorAll(".stat-card");

statCards.forEach(card=>{

    card.addEventListener("mouseenter",()=>{

        card.style.transform = "translateY(-12px) scale(1.03)";

    });

    card.addEventListener("mouseleave",()=>{

        card.style.transform = "";

    });

});



/*==============================================
            Section Parallax
==============================================*/

window.addEventListener("scroll",()=>{

    const scroll = window.scrollY;

    document.querySelectorAll(".hero-shape").forEach(shape=>{

        shape.style.transform =

        `translateY(${scroll * 0.18}px)`;

    });

});



/*==============================================
            Initial Setup
==============================================*/

projectItems.forEach(project=>{

    project.style.transition =

    "opacity .35s ease, transform .35s ease";

});

/*==================================================
            PORTFOLIO JAVASCRIPT
                    Part 5
==================================================*/

/*==============================================
            Project Modal
==============================================*/

const modal = document.querySelector(".project-modal");

const modalImage = document.querySelector(".modal-image img");

const modalTitle = document.querySelector(".modal-body h2");

const modalDescription = document.querySelector(".modal-body p");

const modalTech = document.querySelector(".modal-tech");

const modalClose = document.querySelector(".modal-close");

const modalLinks = document.querySelector(".modal-links");



/*==============================================
        Project Data
==============================================*/

const portfolioProjects = [

    {
        id:1,

        title:"Social Media Website",

        image:"images/project1.jpg",

        description:"A responsive social media platform built using HTML, CSS, JavaScript, Express.js and MongoDB.",

        technologies:[
            "HTML",
            "CSS",
            "JavaScript",
            "Express",
            "MongoDB"
        ],

        github:"#",

        live:"#"
    },

    {
        id:2,

        title:"Movie Finder",

        image:"images/project2.jpg",

        description:"Movie search application using OMDb API with beautiful responsive UI.",

        technologies:[
            "HTML",
            "CSS",
            "JavaScript",
            "API"
        ],

        github:"#",

        live:"#"
    },

    {
        id:3,

        title:"Random Dog Generator",

        image:"images/project3.jpg",

        description:"Random dog image generator using Dog API with loading animation.",

        technologies:[
            "HTML",
            "CSS",
            "JavaScript"
        ],

        github:"#",

        live:"#"
    },

    {
        id:4,

        title:"Portfolio Website",

        image:"images/project4.jpg",

        description:"Personal portfolio website with animations and modern UI.",

        technologies:[
            "HTML",
            "CSS",
            "JavaScript"
        ],

        github:"#",

        live:"#"
    }

];



/*==============================================
        Open Modal
==============================================*/

let currentProject = 0;

const projectButtons = document.querySelectorAll(".view-project");

projectButtons.forEach((button,index)=>{

    button.addEventListener("click",(e)=>{

        e.preventDefault();

        currentProject=index;

        loadProject(currentProject);

        modal.classList.add("active");

        document.body.style.overflow="hidden";

    });

});



/*==============================================
        Load Project
==============================================*/

function loadProject(index){

    const project=portfolioProjects[index];

    if(!project) return;

    modalImage.src=project.image;

    modalTitle.textContent=project.title;

    modalDescription.textContent=project.description;

    modalTech.innerHTML="";

    project.technologies.forEach(skill=>{

        modalTech.innerHTML+=`

        <span>${skill}</span>

        `;

    });

    modalLinks.innerHTML=`

        <a href="${project.github}" class="btn" target="_blank">

            <i class="fab fa-github"></i>

            GitHub

        </a>

        <a href="${project.live}" class="btn-outline" target="_blank">

            <i class="fas fa-arrow-up-right-from-square"></i>

            Live Demo

        </a>

    `;

}



/*==============================================
            Close Modal
==============================================*/

function closeModal(){

    modal.classList.remove("active");

    document.body.style.overflow="";

}


if(modalClose){

    modalClose.addEventListener("click",closeModal);

}


if(modal){

    modal.addEventListener("click",(e)=>{

        if(e.target===modal){

            closeModal();

        }

    });

}



/*==============================================
        Keyboard Shortcuts
==============================================*/

document.addEventListener("keydown",(e)=>{

    if(!modal.classList.contains("active")) return;

    if(e.key==="Escape"){

        closeModal();

    }

});



/*==============================================
        Previous Project
==============================================*/

const prevProject=document.querySelector(".modal-prev");

if(prevProject){

    prevProject.addEventListener("click",()=>{

        currentProject--;

        if(currentProject<0){

            currentProject=portfolioProjects.length-1;

        }

        loadProject(currentProject);

    });

}



/*==============================================
        Next Project
==============================================*/

const nextProject=document.querySelector(".modal-next");

if(nextProject){

    nextProject.addEventListener("click",()=>{

        currentProject++;

        if(currentProject>=portfolioProjects.length){

            currentProject=0;

        }

        loadProject(currentProject);

    });

}



/*==============================================
        Arrow Key Navigation
==============================================*/

document.addEventListener("keydown",(e)=>{

    if(!modal.classList.contains("active")) return;

    if(e.key==="ArrowRight"){

        currentProject++;

        if(currentProject>=portfolioProjects.length){

            currentProject=0;

        }

        loadProject(currentProject);

    }

    if(e.key==="ArrowLeft"){

        currentProject--;

        if(currentProject<0){

            currentProject=portfolioProjects.length-1;

        }

        loadProject(currentProject);

    }

});



/*==============================================
        Modal Animation
==============================================*/

if(modal){

    modal.addEventListener("transitionend",()=>{

        if(modal.classList.contains("active")){

            modalImage.classList.add("zoom-in");

        }

    });

}

/*==================================================
            PORTFOLIO JAVASCRIPT
                    Part 6
==================================================*/

/*==============================================
            Contact Form
==============================================*/

const contactForm = document.querySelector(".contact-form");

const nameInput = document.querySelector("#name");

const emailInput = document.querySelector("#email");

const subjectInput = document.querySelector("#subject");

const messageInput = document.querySelector("#message");

const submitButton = contactForm
    ? contactForm.querySelector("button")
    : null;



/*==============================================
            Email Validation
==============================================*/

function isValidEmail(email){

    const pattern =

    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return pattern.test(email);

}



/*==============================================
            Toast Notification
==============================================*/

function showToast(message,type="success"){

    const toast=document.createElement("div");

    toast.className=`toast ${type}`;

    toast.innerHTML=`

        <i class="fas fa-${
            type==="success"
            ?"check-circle"
            :"triangle-exclamation"
        }"></i>

        <span>${message}</span>

    `;

    document.body.appendChild(toast);

    setTimeout(()=>{

        toast.classList.add("show");

    },100);

    setTimeout(()=>{

        toast.classList.remove("show");

        setTimeout(()=>{

            toast.remove();

        },400);

    },3000);

}



/*==============================================
        Save Draft Automatically
==============================================*/

function saveDraft(){

    localStorage.setItem("portfolio-name",nameInput.value);

    localStorage.setItem("portfolio-email",emailInput.value);

    localStorage.setItem("portfolio-subject",subjectInput.value);

    localStorage.setItem("portfolio-message",messageInput.value);

}


[nameInput,emailInput,subjectInput,messageInput]

.forEach(input=>{

    if(input){

        input.addEventListener("input",saveDraft);

    }

});



/*==============================================
        Load Draft
==============================================*/

window.addEventListener("load",()=>{

    if(nameInput){

        nameInput.value=

        localStorage.getItem("portfolio-name") || "";

    }

    if(emailInput){

        emailInput.value=

        localStorage.getItem("portfolio-email") || "";

    }

    if(subjectInput){

        subjectInput.value=

        localStorage.getItem("portfolio-subject") || "";

    }

    if(messageInput){

        messageInput.value=

        localStorage.getItem("portfolio-message") || "";

    }

});



/*==============================================
        Form Validation
==============================================*/

function validateForm(){

    if(nameInput.value.trim()===""){

        showToast("Please enter your name.","error");

        nameInput.focus();

        return false;

    }

    if(emailInput.value.trim()===""){

        showToast("Email is required.","error");

        emailInput.focus();

        return false;

    }

    if(!isValidEmail(emailInput.value.trim())){

        showToast("Enter a valid email address.","error");

        emailInput.focus();

        return false;

    }

    if(subjectInput.value.trim()===""){

        showToast("Please enter a subject.","error");

        subjectInput.focus();

        return false;

    }

    if(messageInput.value.trim().length<10){

        showToast(

        "Message should contain at least 10 characters.",

        "error"

        );

        messageInput.focus();

        return false;

    }

    return true;

}



/*==============================================
        Submit Form
==============================================*/

if(contactForm){

contactForm.addEventListener("submit",(e)=>{

    e.preventDefault();

    if(!validateForm()) return;

    submitButton.disabled=true;

    submitButton.innerHTML=`

        <i class="fas fa-spinner fa-spin"></i>

        Sending...

    `;

    setTimeout(()=>{

        showToast(

        "Message sent successfully!"

        );

        contactForm.reset();

        localStorage.removeItem("portfolio-name");

        localStorage.removeItem("portfolio-email");

        localStorage.removeItem("portfolio-subject");

        localStorage.removeItem("portfolio-message");

        submitButton.disabled=false;

        submitButton.innerHTML=`

            Send Message

        `;

    },1800);

});

}



/*==============================================
        Input Focus Animation
==============================================*/

document.querySelectorAll(

".contact-form input, .contact-form textarea"

)

.forEach(field=>{

    field.addEventListener("focus",()=>{

        field.parentElement.classList.add("focus");

    });

    field.addEventListener("blur",()=>{

        if(field.value===""){

            field.parentElement.classList.remove("focus");

        }

    });

});



/*==============================================
        Character Counter
==============================================*/

if(messageInput){

    const counter=document.createElement("small");

    counter.className="char-counter";

    counter.textContent="0 / 500";

    messageInput.after(counter);

    messageInput.setAttribute("maxlength","500");

    messageInput.addEventListener("input",()=>{

        counter.textContent=

        `${messageInput.value.length} / 500`;

    });

}

/*==================================================
            PORTFOLIO JAVASCRIPT
                    Part 7
==================================================*/

/*==============================================
            Preloader
==============================================*/

const preloader = document.querySelector(".preloader");

window.addEventListener("load", () => {

    if (!preloader) return;

    preloader.classList.add("hide");

    setTimeout(() => {

        preloader.remove();

    }, 700);

});



/*==============================================
            Theme Icon Update
==============================================*/

function updateThemeIcon() {

    if (!themeToggle) return;

    const icon = themeToggle.querySelector("i");

    if (!icon) return;

    if (document.body.classList.contains("light-mode")) {

        icon.classList.remove("fa-moon");

        icon.classList.add("fa-sun");

    }

    else {

        icon.classList.remove("fa-sun");

        icon.classList.add("fa-moon");

    }

}

updateThemeIcon();

if (themeToggle) {

    themeToggle.addEventListener("click", updateThemeIcon);

}



/*==============================================
            Mouse Parallax
==============================================*/

const parallaxItems = document.querySelectorAll(

    ".hero-image, .hero-shape, .floating"

);

document.addEventListener("mousemove", (e) => {

    const x = e.clientX / window.innerWidth;

    const y = e.clientY / window.innerHeight;

    parallaxItems.forEach((item, index) => {

        const speed = (index + 1) * 8;

        item.style.transform =

            `translate(${x * speed}px, ${y * speed}px)`;

    });

});



/*==============================================
            Floating Animation
==============================================*/

const floatingCards = document.querySelectorAll(

    ".service-card, .project-card"

);

floatingCards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transition = "0.4s";

        card.style.transform += " scale(1.02)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "";

    });

});



/*==============================================
            Hero Background Rotation
==============================================*/

const hero = document.querySelector(".hero");

const heroGradients = [

    "linear-gradient(135deg,#0f172a,#1e293b)",

    "linear-gradient(135deg,#1e293b,#0f172a)",

    "linear-gradient(135deg,#0b1120,#1e3a8a)",

    "linear-gradient(135deg,#0f172a,#0b1120)"

];

let heroIndex = 0;

if (hero) {

    setInterval(() => {

        hero.style.background = heroGradients[heroIndex];

        heroIndex++;

        if (heroIndex >= heroGradients.length) {

            heroIndex = 0;

        }

    }, 8000);

}



/*==============================================
            Ripple Button Effect
==============================================*/

document.querySelectorAll(".btn").forEach(button => {

    button.addEventListener("click", function (e) {

        const ripple = document.createElement("span");

        ripple.className = "ripple";

        const rect = this.getBoundingClientRect();

        ripple.style.left =

            (e.clientX - rect.left) + "px";

        ripple.style.top =

            (e.clientY - rect.top) + "px";

        this.appendChild(ripple);

        setTimeout(() => {

            ripple.remove();

        }, 600);

    });

});



/*==============================================
            Lazy Loading Images
==============================================*/

const lazyImages = document.querySelectorAll("img[data-src]");

const lazyObserver = new IntersectionObserver(

(entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            const image = entry.target;

            image.src = image.dataset.src;

            image.removeAttribute("data-src");

            lazyObserver.unobserve(image);

        }

    });

},

{

    threshold:0.1

}

);

lazyImages.forEach(image => {

    lazyObserver.observe(image);

});



/*==============================================
            Random Floating Shapes
==============================================*/

const shapeContainer = document.querySelector(".floating-shapes");

if (shapeContainer) {

    for (let i = 0; i < 15; i++) {

        const shape = document.createElement("span");

        shape.className = "shape";

        shape.style.left = Math.random() * 100 + "%";

        shape.style.top = Math.random() * 100 + "%";

        shape.style.animationDuration =

            (5 + Math.random() * 8) + "s";

        shape.style.animationDelay =

            Math.random() * 5 + "s";

        shapeContainer.appendChild(shape);

    }

}



/*==============================================
        Performance Optimization
==============================================*/

let resizeTimer;

window.addEventListener("resize", () => {

    clearTimeout(resizeTimer);

    resizeTimer = setTimeout(() => {

        updateScrollProgress();

        stickyHeader();

        activeMenu();

    }, 150);

});

/*==================================================
            PORTFOLIO JAVASCRIPT
                    Part 8
            Final Part
==================================================*/

/*==============================================
            Auto Copyright Year
==============================================*/

const yearElement = document.querySelector("#current-year");

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}



/*==============================================
            Custom Cursor
==============================================*/

const cursor = document.querySelector(".cursor");

const cursorDot = document.querySelector(".cursor-dot");

if (cursor && cursorDot) {

    document.addEventListener("mousemove", (e) => {

        cursor.style.left = e.clientX + "px";

        cursor.style.top = e.clientY + "px";

        cursorDot.style.left = e.clientX + "px";

        cursorDot.style.top = e.clientY + "px";

    });

    document.querySelectorAll(

        "a,button,.btn,.service-card,.project-card"

    ).forEach(item => {

        item.addEventListener("mouseenter", () => {

            cursor.classList.add("active");

        });

        item.addEventListener("mouseleave", () => {

            cursor.classList.remove("active");

        });

    });

}



/*==============================================
            Keyboard Shortcuts
==============================================*/

document.addEventListener("keydown", (e) => {

    if (e.altKey && e.key.toLowerCase() === "h") {

        window.location.href = "#home";

    }

    if (e.altKey && e.key.toLowerCase() === "p") {

        window.location.href = "#projects";

    }

    if (e.altKey && e.key.toLowerCase() === "c") {

        window.location.href = "#contact";

    }

});



/*==============================================
        Pause Animations When Hidden
==============================================*/

document.addEventListener("visibilitychange", () => {

    const state = document.hidden ? "paused" : "running";

    document.querySelectorAll("*").forEach(element => {

        element.style.animationPlayState = state;

    });

});



/*==============================================
            Easter Egg
==============================================*/

let logoClickCount = 0;

const logo = document.querySelector(".logo");

if (logo) {

    logo.addEventListener("click", () => {

        logoClickCount++;

        if (logoClickCount === 5) {

            showToast(

                "🎉 Easter Egg Unlocked! Thanks for visiting my portfolio."

            );

            logoClickCount = 0;

        }

    });

}



/*==============================================
            Image Fallback
==============================================*/

document.querySelectorAll("img").forEach(image => {

    image.addEventListener("error", () => {

        image.src =

        "https://via.placeholder.com/600x400?text=Image+Unavailable";

    });

});



/*==============================================
            Copy Email
==============================================*/

const emailCopy = document.querySelector(".copy-email");

if (emailCopy) {

    emailCopy.addEventListener("click", () => {

        const email = emailCopy.dataset.email;

        navigator.clipboard.writeText(email)

        .then(() => {

            showToast("Email copied to clipboard.");

        })

        .catch(() => {

            showToast("Unable to copy email.","error");

        });

    });

}



/*==============================================
        Scroll Restoration
==============================================*/

if ("scrollRestoration" in history) {

    history.scrollRestoration = "manual";

}

window.addEventListener("load", () => {

    window.scrollTo({

        top:0,

        behavior:"instant"

    });

});



/*==============================================
            Console Welcome
==============================================*/

console.clear();

console.log(

`%c
██████╗  ██████╗ ██████╗ ████████╗
██╔══██╗██╔═══██╗██╔══██╗╚══██╔══╝
██████╔╝██║   ██║██████╔╝   ██║
██╔═══╝ ██║   ██║██╔══██╗   ██║
██║     ╚██████╔╝██║  ██║   ██║
╚═╝      ╚═════╝ ╚═╝  ╚═╝   ╚═╝

Portfolio Developed by Aryan
`,
"color:#38bdf8;font-size:12px;font-weight:bold;"
);



/*==============================================
            Final Initialization
==============================================*/

function initializePortfolio(){

    updateScrollProgress();

    stickyHeader();

    activeMenu();

    navbarAnimation();

    toggleScrollButton();

    updateThemeIcon();

}

initializePortfolio();



/*==============================================
                End of File
==================================================*/
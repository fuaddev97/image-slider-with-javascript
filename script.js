const body = document.querySelector("body");
const slideLeft = document.querySelector(".slide-left");
const slideRight = document.querySelector(".slide-right");
const chosenSlide = document.querySelector(".chosen-slide");
const paraOne = document.querySelector(".para-one");
const paraTwo = document.querySelector(".para-two");
const topic = document.querySelector(".topic");
const learnMoreBtn = document.querySelector(".learn-more");

const slidingRight = () => {
    learnMoreBtn.classList.remove("button-appear");
    if(window.getComputedStyle(document.body).backgroundImage.includes('img-1.jpg')) {
        body.style.backgroundImage = 'url("img-2.jpg")';
        chosenSlide.style.transform = "translateX(360px)";
        paraOne.style.opacity = "0";
        paraTwo.style.opacity = "0";
        topic.style.opacity = "0";
        learnMoreBtn.style.opacity = "0";
        learnMoreBtn.style.width = "0";
        slideRight.style.display = "flex";
        slideRight.style.pointerEvents = "auto";
        slideLeft.style.display = "flex";
        slideLeft.style.pointerEvents = "auto";
        setTimeout(() => {
            topic.innerText = "MASTER JAVASCRIPT AND DOM MANIPULATION";
            paraTwo.innerText = "Learn JavaScript from scratch and become a professional front-end developer with hands-on projects and real-world examples.";
            paraOne.style.opacity = "1";
            paraTwo.style.opacity = "1";
            topic.style.opacity = "1";
            learnMoreBtn.style.opacity = "1";
            learnMoreBtn.classList.add("button-appear");
            learnMoreBtn.style.width = "200px";
        }, 500);
    } else if (window.getComputedStyle(document.body).backgroundImage.includes('img-2.jpg')) {
        body.style.backgroundImage = 'url("img-3.jpg")';
        chosenSlide.style.transform = "translateX(720px)";
        paraOne.style.opacity = "0";
        paraTwo.style.opacity = "0";
        topic.style.opacity = "0";
        learnMoreBtn.style.opacity = "0";
        learnMoreBtn.style.width = "0";
        slideRight.style.display = "flex";
        slideRight.style.pointerEvents = "auto";
        slideLeft.style.display = "flex";
        slideLeft.style.pointerEvents = "auto";
        setTimeout(() => {
            paraOne.innerText = "image 03";
            topic.innerText = "MASTER CSS AND RESPONSIVE DESIGN";
            paraTwo.innerText = "Learn CSS from scratch and become a professional front-end developer with hands-on projects and real-world examples.";
            paraOne.style.opacity = "1";
            paraTwo.style.opacity = "1";
            topic.style.opacity = "1";
            learnMoreBtn.style.opacity = "1";
            learnMoreBtn.classList.add("button-appear");
            learnMoreBtn.style.width = "200px";
        }, 500);
    } else if (window.getComputedStyle(document.body).backgroundImage.includes('img-3.jpg')) {
        body.style.backgroundImage = 'url("img-4.jpg")';
        chosenSlide.style.transform = "translateX(1100px)";
        paraOne.style.opacity = "0";
        paraTwo.style.opacity = "0";
        topic.style.opacity = "0";
        learnMoreBtn.style.opacity = "0";
        learnMoreBtn.style.width = "0";
        slideRight.style.display = "none";
        slideRight.style.pointerEvents = "none";
        slideLeft.style.display = "flex";
        slideLeft.style.pointerEvents = "auto";
        setTimeout(() => {
            paraOne.innerText = "image 04";
            topic.innerText = "MASTER FRONTEND WEB DEVELOPMENT";
            paraTwo.innerText = "Learn HTML,CSS & JavaScript. Become a professional front-end developer and get clients as fast as possible.";
            paraOne.style.opacity = "1";
            paraTwo.style.opacity = "1";
            topic.style.opacity = "1";
            learnMoreBtn.style.opacity = "1";
            learnMoreBtn.classList.add("button-appear");
            learnMoreBtn.style.width = "200px";
        }, 500);
    };
};

const slidingLeft = () => {
    learnMoreBtn.classList.remove("button-appear");
    if(window.getComputedStyle(document.body).backgroundImage.includes('img-4.jpg')) {
        body.style.backgroundImage = 'url("img-3.jpg")';
        chosenSlide.style.transform = "translateX(720px)";
        paraOne.style.opacity = "0";
        paraTwo.style.opacity = "0";
        topic.style.opacity = "0";
        learnMoreBtn.style.opacity = "0";
        learnMoreBtn.style.width = "0";
        slideRight.style.display = "flex";
        slideRight.style.pointerEvents = "auto";
        slideLeft.style.display = "flex";
        slideLeft.style.pointerEvents = "auto";
        setTimeout(() => {
            paraOne.innerText = "image 03";
            topic.innerText = "MASTER CSS AND RESPONSIVE DESIGN";
            paraTwo.innerText = "Learn CSS from scratch and become a professional front-end developer with hands-on projects and real-world examples.";
            paraOne.style.opacity = "1";
            paraTwo.style.opacity = "1";
            topic.style.opacity = "1";
            learnMoreBtn.style.opacity = "1";
            learnMoreBtn.classList.add("button-appear");
            learnMoreBtn.style.width = "200px";
        }, 500);
    } else if(window.getComputedStyle(document.body).backgroundImage.includes('img-3.jpg')) {
        body.style.backgroundImage = 'url("img-2.jpg")';
        chosenSlide.style.transform = "translateX(360px)";
        paraOne.style.opacity = "0";
        paraTwo.style.opacity = "0";
        topic.style.opacity = "0";
        learnMoreBtn.style.opacity = "0";
        learnMoreBtn.style.width = "0";
        slideRight.style.display = "flex";
        slideRight.style.pointerEvents = "auto";
        slideLeft.style.display = "flex";
        slideLeft.style.pointerEvents = "auto";
        setTimeout(() => {
            paraOne.innerText = "image 02";
            topic.innerText = "MASTER JAVASCRIPT AND DOM MANIPULATION";
            paraTwo.innerText = "Learn JavaScript from scratch and become a professional front-end developer with hands-on projects and real-world examples.";
            paraOne.style.opacity = "1";
            paraTwo.style.opacity = "1";
            topic.style.opacity = "1";
            learnMoreBtn.style.opacity = "1";
            learnMoreBtn.classList.add("button-appear");
            learnMoreBtn.style.width = "200px";
        }, 500);
    } else if (window.getComputedStyle(document.body).backgroundImage.includes('img-2.jpg')) {
        body.style.backgroundImage = 'url("img-1.jpg")';
        chosenSlide.style.transform = "translateX(0px)";
        paraOne.style.opacity = "0";
        paraTwo.style.opacity = "0";
        topic.style.opacity = "0";
        learnMoreBtn.style.opacity = "0";
        learnMoreBtn.style.width = "0";
        slideRight.style.display = "flex";
        slideRight.style.pointerEvents = "auto";
        slideLeft.style.display = "none";
        slideLeft.style.pointerEvents = "none";
        setTimeout(() => {
            paraOne.innerText = "image 01";
            topic.innerText = "IMAGE SLIDER IN JAVASCRIPT";
            paraTwo.innerText = "A responsive and animated image slider with nav buttons using HTML, CSS and JAVASCRIPT";
            paraOne.style.opacity = "1";
            paraTwo.style.opacity = "1";
            topic.style.opacity = "1";
            learnMoreBtn.style.opacity = "1";
            learnMoreBtn.classList.add("button-appear");
            learnMoreBtn.style.width = "200px";
        }, 500);
    };
};

slideRight.addEventListener("click", slidingRight);
slideLeft.addEventListener("click", slidingLeft);
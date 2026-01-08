const menuIcon = document.getElementById("menu-icon");
const navbar = document.getElementById("navbar");

menuIcon.addEventListener("click", () => {
  navbar.classList.toggle("active");
});

const video = document.querySelector("video");
video.playbackRate = 0.5;


ScrollTrigger.matchMedia({
  "(max-width: 768px)": function () {
    ScrollTrigger.getAll().forEach(st => st.kill());
  }
});



gsap.registerPlugin(ScrollTrigger);

/* hide second content initially */
gsap.set(".ambience-features", { opacity: 0 });
gsap.set(".feature", { opacity: 0, y: 60 });

/* slow video */
document.querySelector(".bg-video").playbackRate = 0.6;



gsap.registerPlugin(ScrollTrigger);

/* Slow down video feel */
document.querySelector(".bg-video").playbackRate = 0.6;

const tl = gsap.timeline({
  scrollTrigger: {
    trigger: ".ambience-section",
    start: "top top",
    end: "+=150%",
    scrub: true,
    pin: ".ambience-pin"
  }
});

/* 1: First content stays */
tl.to(".ambience-hero", {
  opacity: 1,
  duration: 1
});

/* 2: First content OUT */
tl.to(".ambience-hero", {
  opacity: 0,
  y: -100,
  duration: 1
});

/* 3: Enable second container */
tl.to(".ambience-features", {
  opacity: 1,
  duration: 0.3
});

/* 4: Second content ONE BY ONE */
tl.to(".feature", {
  opacity: 1,
  y: 0,
  stagger: 0.3,
  duration: 1
});


gsap.timeline({
  scrollTrigger: {
    trigger: ".video-section",
    start: "top top",
    end: "+=200%",
    scrub: true,
    pin: true
  }
})
.to(".content-1", { opacity: 0, y: -80 })
.from(".content-2 .item", {
  opacity: 0,
  y: 60,
  stagger: 0.3
});


gsap.fromTo(".logo img",
  { opacity: 0 },
  {
    opacity: 1,
    duration: 1.5,
    repeat: -1,
    yoyo: true,
    ease: "power1.inOut"
  }
);



const items = document.querySelectorAll('.showcase-item');
const section = document.querySelector('.scroll-showcase');

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY - section.offsetTop;
  const index = Math.floor(scrollY / window.innerHeight);

  items.forEach((item, i) => {
    item.classList.toggle('active', i === index);
  });
});



const steps = document.querySelectorAll('.product-step');

window.addEventListener('scroll', () => {
  steps.forEach(step => {
    const rect = step.getBoundingClientRect();
    if (rect.top < window.innerHeight - 150) {
      step.classList.add('active');
    }
  });
});






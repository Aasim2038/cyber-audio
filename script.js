// 1. Initial Loading Animation (Timeline create kiya)
var tl = gsap.timeline();

// Navbar animation
tl.from("nav", {
    y: -50,          // Upar se neeche aayega
    opacity: 0,      // Gayab se visible hoga
    duration: 1,
    ease: "power3.out"
});

// Text animation (Ek ke baad ek)
tl.from(".hero-text > *", { // Select all children of hero-text
    y: 50,           // Neeche se upar
    opacity: 0,
    duration: 1,
    stagger: 0.2,    // Har element ke beech 0.2s ka gap
    ease: "power3.out"
}, "-=0.5"); // Navbar animation khatam hone se 0.5s pehle shuru ho

// Headphone Pop-up Animation
tl.from(".hero-image", {
    x: 100,          // Right side se aayega
    opacity: 0,
    duration: 1.5,
    ease: "back.out(1.7)" // Thoda bounce karega rukne se pehle
}, "-=1");

// 2. Floating Animation (Headphone hawa me udta rahega)
gsap.to(".product-img", {
    y: 20,           // 20px upar neeche hoga
    duration: 2,
    yoyo: true,      // Wapis apni jagah aayega
    repeat: -1,      // Infinite loop
    ease: "sine.inOut"
});

// 3. Mouse Move Effect (Thoda premium feel ke liye)
document.addEventListener("mousemove", (e) => {
    // Screen ke center se mouse ki doori nikalo
    let x = (window.innerWidth / 2 - e.pageX) / 20;
    let y = (window.innerHeight / 2 - e.pageY) / 20;

    // Headphone ko mouse ke opposite direction me move karo
    gsap.to(".product-img", {
        x: x,
        y: y,
        duration: 0.5 // Smooth movement
    });
});

// Plugin Register karna zaroori hai
gsap.registerPlugin(ScrollTrigger);

// Scroll Animation
gsap.from(".feature-card", {
    scrollTrigger: {
        trigger: ".features", // Jab ye section screen pe aayega
        start: "top 80%",     // Jab section ka top screen ke 80% pe hoga
        toggleActions: "play none none reverse", // Upar jane pe wapis reverse hoga
        // markers: true      // Isko uncomment karke dekh sakte ho start point kahan hai
    },
    y: 100,           // 100px neeche se aayenge
    opacity: 0,       // Gayab rahenge
    duration: 1,
    stagger: 0.3,     // Ek ke baad ek aayenge (0.3s gap)
    ease: "power3.out"
});

// Title Animation (Left se aayega)
gsap.from(".section-title", {
    scrollTrigger: {
        trigger: ".features",
        start: "top 80%",
    },
    x: -100,
    opacity: 0,
    duration: 1,
    ease: "power3.out"
});
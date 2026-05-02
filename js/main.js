// REGISTER GSAP PLUGINS
gsap.registerPlugin(ScrollTrigger);

window.onload = () => {
    initAnimations();
};

function initAnimations() {
    // 1. Progress Bar Logic
    gsap.to(".progress-bar", {
        width: "100%",
        ease: "none",
        scrollTrigger: {
            trigger: "body",
            start: "top top",
            end: "bottom bottom",
            scrub: 0.3
        }
    });

    // 2. Hero Intro Parallax
    gsap.to(".main-logo", {
        y: -100,
        opacity: 0,
        scrollTrigger: {
            trigger: ".hero-intro",
            start: "top top",
            end: "bottom top",
            scrub: true
        }
    });

    // 3. Villains Stage (Pinning)
    const villainsTL = gsap.timeline({
        scrollTrigger: {
            trigger: ".villains-stage",
            start: "top top",
            end: "+=200%", // Scroll distance for the animation
            pin: true,
            scrub: 1,
            // markers: true // Uncomment for debug
        }
    });

    villainsTL
        .to(".ultron", { opacity: 1, y: 0, filter: "grayscale(0) brightness(1)", duration: 1 })
        .to(".loki", { opacity: 1, y: 0, filter: "grayscale(0) brightness(1)", duration: 1 }, "-=0.5")
        .to(".thanos", { opacity: 1, y: 0, filter: "grayscale(0) brightness(1)", duration: 1 }, "-=0.5")
        .to(".villains-container", { scale: 0.8, opacity: 0, duration: 1, delay: 0.5 });

    // 4. Hero Stage Logic (Reusable function)
    function createHeroStage(sectionId, charSelector) {
        const stage = document.querySelector(sectionId);
        const chars = stage.querySelectorAll(".char");
        const img = stage.querySelector(".character-img");

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: stage,
                start: "top top",
                end: "+=200%",
                pin: true,
                scrub: 1
            }
        });

        tl.from(chars, {
            y: 100,
            opacity: 0,
            stagger: 0.05,
            ease: "back.out(2)",
            duration: 1
        })
        .from(img, {
            scale: 0.5,
            opacity: 0,
            x: 200,
            duration: 1.5
        }, "-=0.5")
        .to(chars, {
            letterSpacing: "50px",
            opacity: 0,
            duration: 1
        }, "+=0.5")
        .to(img, {
            x: -200,
            opacity: 0,
            scale: 1.2,
            duration: 1
        }, "-=1");
    }

    createHeroStage(".ironman-stage", ".ironman-stage .char");
    createHeroStage(".cap-stage", ".cap-stage .char");

    // 5. Final Stage Animation
    gsap.from(".final-logo", {
        scale: 0,
        opacity: 0,
        duration: 2,
        scrollTrigger: {
            trigger: ".final-stage",
            start: "top 80%",
            toggleActions: "play none none reverse"
        }
    });
}

// 6. Smooth Scroll Simulation (Optional but recommended for premium feel)
// We use a simple mouse-wheel listener for smoother momentum if needed, 
// but GSAP scrub: 1 already handles most of the smoothness.
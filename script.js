// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.querySelector(".main-nav");

if (menuToggle && mainNav) {

menuToggle.addEventListener("click", () => {

    const isOpen = mainNav.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

});

}
// BACK TO TOP BUTTON

const backToTop = document.createElement("button");

backToTop.className = "back-to-top";
backToTop.type = "button";
backToTop.setAttribute("aria-label", "Back to top");
backToTop.innerHTML = "&#8593;";

document.body.appendChild(backToTop);

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {
        backToTop.classList.add("visible");
    } else {
        backToTop.classList.remove("visible");
    }

});

backToTop.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? "instant" : "smooth"
    });

});

// SCROLL-TRIGGERED REVEAL ANIMATIONS

const revealElements = document.querySelectorAll(
    ".section-heading, " +
    ".challenge-card, " +
    ".residential-image, " +
    ".residential-content, " +
    ".services-heading, " +
    ".service-card, " +
    ".residential-services-image, " +
    ".residential-services-content, " +
    ".quote-intro, " +
    ".quote-form, " +
    ".about-intro-content, " +
    ".about-value, " +
    ".projects-heading, " +
    ".project-card, " +
    ".project-detail-image, " +
    ".project-detail-info, " +
    ".team-section-heading, " +
    ".team-expertise-card, " +
    ".team-collaboration-image, " +
    ".team-collaboration-content, " +
    ".team-process-heading, " +
    ".team-process-step, " +
    ".contact-enquiry-intro, " +
    ".contact-form-container"
);

const prefersReducedMotion = window.matchMedia(
"(prefers-reduced-motion: reduce)"
).matches;

if (prefersReducedMotion) {

revealElements.forEach(element => {
    element.classList.add("is-visible");
});

} else {

const revealObserver = new IntersectionObserver((entries, observer) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("is-visible");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.15
});

revealElements.forEach((element, index) => {

    if (element.classList.contains("challenge-card")) {
        element.style.transitionDelay = `${index * 120}ms`;
    }

    revealObserver.observe(element);

});

}
// QUOTE FORM DEMONSTRATION

const quoteForm = document.getElementById("quoteForm");
const quoteFeedback = document.getElementById("quoteFeedback");

if (quoteForm && quoteFeedback) {

    quoteForm.addEventListener("submit", function(event) {

        event.preventDefault();

        quoteFeedback.textContent =
            "Thank you for exploring Vantage Crest Construction. This is an independent website demonstration; your enquiry has not been sent.";

        quoteFeedback.style.color = "#a7834f";

        quoteForm.reset();

    });

}
/* DYNAMIC PROJECT DETAILS */

const detailImage = document.getElementById("detailImage");

if (detailImage) {
    const projectData = {
        residential: {
            title: "Contemporary Private Residence",
            category: "RESIDENTIAL CONSTRUCTION",
            description: "An illustrative concept exploring contemporary residential architecture, practical layouts and refined exterior details.",
            image: "images/residential-construction.jpg",
            alt: "Contemporary luxury two-storey private residence",
            overviewTitle: "A Home Designed With Purpose.",
            overviewText: "This concept explores how architectural character, comfortable living spaces and thoughtful exterior planning can come together.",
            specCategory: "Residential Construction",
            approach: "Contemporary Architecture"
        },

        commercial: {
            title: "Commercial Development",
            category: "COMMERCIAL CONSTRUCTION",
            description: "An illustrative commercial construction concept focused on functional business spaces and modern development possibilities.",
            image: "images/commercial-construction.jpg",
            alt: "Commercial construction site with workers and equipment",
            overviewTitle: "Spaces Built For Business.",
            overviewText: "Explore a commercial construction concept that considers practical operations, structural planning and modern business needs.",
            specCategory: "Commercial Construction",
            approach: "Functional Development"
        },

        interiors: {
            title: "Refined Interior Finishes",
            category: "INTERIOR FINISHING",
            description: "An illustrative interior concept showcasing coordinated finishes, thoughtful material choices and modern design details.",
            image: "images/interior-finishes.png",
            alt: "Modern interior finishing concept",
            overviewTitle: "Details That Define A Space.",
            overviewText: "This concept explores how carefully selected finishes, textures and materials can contribute to a cohesive interior.",
            specCategory: "Interior Finishing",
            approach: "Modern Interior Design"
        },

        bedroom: {
            title: "Warm Residential Living",
            category: "RESIDENTIAL INTERIORS",
            description: "An illustrative bedroom concept combining warm lighting, comfortable furnishings and a calm residential atmosphere.",
            image: "images/residential-interior.png",
            alt: "Warm contemporary bedroom interior",
            overviewTitle: "Comfort In Every Detail.",
            overviewText: "Explore a residential interior concept focused on comfort, natural light and a considered approach to everyday living.",
            specCategory: "Residential Interiors",
            approach: "Warm Contemporary Design"
        },

        garden: {
            title: "Garden & Outdoor Retreat",
            category: "LANDSCAPING",
            description: "An illustrative outdoor living concept featuring landscaped greenery, garden seating and inviting exterior spaces.",
            image: "images/garden-retreat.png",
            alt: "Landscaped garden and outdoor retreat concept",
            overviewTitle: "Outdoor Spaces To Enjoy.",
            overviewText: "This concept explores how landscaping, outdoor seating and thoughtful garden planning can create welcoming exterior environments.",
            specCategory: "Landscaping",
            approach: "Landscape Design"
        },

        "garden-residence": {
            title: "Modern Garden Residence",
            category: "EXTERIOR DESIGN",
            description: "An illustrative residential concept combining contemporary architecture, landscaped surroundings and inviting outdoor spaces.",
            image: "images/garden-residence.png",
            alt: "Modern residence surrounded by landscaped gardens",
            overviewTitle: "Architecture Meets Nature.",
            overviewText: "Explore a residential concept that brings together modern architectural lines, greenery and carefully considered outdoor living.",
            specCategory: "Residential Exterior",
            approach: "Modern Landscape Integration"
        }
    };

    const projectKey = new URLSearchParams(window.location.search).get("project");
    const project = projectData[projectKey];

    if (project) {
        document.getElementById("detailCategory").textContent = project.category;
        document.getElementById("detailTitle").textContent = project.title;
        document.getElementById("detailDescription").textContent = project.description;

        detailImage.src = project.image;
        detailImage.alt = project.alt;

        document.getElementById("overviewTitle").textContent = project.overviewTitle;
        document.getElementById("overviewText").textContent = project.overviewText;
        document.getElementById("specCategory").textContent = project.specCategory;
        document.getElementById("specApproach").textContent = project.approach;

        document.title = project.title + " | Vantage Crest Construction";
    }
}
/* CONTACT FORM DEMONSTRATION */

const contactForm = document.getElementById("contactForm");
const contactFeedback = document.getElementById("contactFeedback");

if (contactForm && contactFeedback) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        contactFeedback.textContent =
            "Thank you for exploring Vantage Crest Construction. This is an independent website demonstration; your enquiry has not been sent or stored.";

        contactFeedback.style.color = "#a7834f";

        contactForm.reset();

    });

}
document.addEventListener("DOMContentLoaded", () => {

    // 1. WATER CURSOR REVEAL EFFECT
    const topImage = document.querySelector(".top");

    if (topImage) {
        let mouseX = window.innerWidth / 2;
        let mouseY = window.innerHeight / 2;
        let currentX = mouseX;
        let currentY = mouseY;

        window.addEventListener("mousemove", (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        function animate() {
            currentX += (mouseX - currentX) * 0.08;
            currentY += (mouseY - currentY) * 0.08;

            topImage.style.webkitMaskImage =
                `radial-gradient(circle 160px at ${currentX}px ${currentY}px,
                transparent 0%,
                transparent 40%,
                black 75%)`;

            topImage.style.maskImage =
                `radial-gradient(circle 160px at ${currentX}px ${currentY}px,
                transparent 0%,
                transparent 40%,
                black 75%)`;

            requestAnimationFrame(animate);
        }

        animate();
    }

    // 2. TRACKLIST IMAGE SWAP FOR EACH SECTION
    document.querySelectorAll(".tracklist-section").forEach((section) => {
        const trackImage = section.querySelector(".tracklist-container img");

        if (!trackImage) return;

        const defaultSrc = trackImage.getAttribute("src") || "";
        const hotspots = Array.from(section.querySelectorAll(".track-btn"));
        const links = Array.from(section.querySelectorAll(".track-link-btn"));

        const linkGroups = {
            btn1: links.filter((link) => link.dataset.group === "btn1"),
            btn2: links.filter((link) => link.dataset.group === "btn2"),
            btn3: links.filter((link) => link.dataset.group === "btn3")
        };

        function showLinks(groupName) {
            Object.entries(linkGroups).forEach(([name, groupLinks]) => {
                groupLinks.forEach((link) => {
                    if (!link) return;
                    link.classList.toggle("is-visible", name === groupName);
                });
            });
        }

        hotspots.forEach((hotspot) => {
            const groupName = hotspot.dataset.group || "btn1";
            const relatedLinks = linkGroups[groupName] || [];

            const activateGroup = () => {
                trackImage.style.transition = "transform 0.25s ease";
                trackImage.style.transform = "scale(0.98) translateY(4px)";

                setTimeout(() => {
                    trackImage.src = hotspot.dataset.target;
                    trackImage.style.transform = "scale(1) translateY(0)";
                    showLinks(groupName);
                }, 120);
            };

            const deactivateGroup = () => {
                trackImage.style.transition = "transform 0.25s ease";
                trackImage.style.transform = "scale(0.98) translateY(4px)";

                setTimeout(() => {
                    trackImage.src = defaultSrc;
                    trackImage.style.transform = "scale(1) translateY(0)";
                    showLinks(null);
                }, 120);
            };

            const shouldStayActive = (nextTarget) => {
                if (!nextTarget) return false;
                return relatedLinks.some((link) => link?.contains(nextTarget)) || hotspot.contains(nextTarget);
            };

            hotspot.addEventListener("mouseenter", activateGroup);
            hotspot.addEventListener("mouseleave", (event) => {
                if (!shouldStayActive(event.relatedTarget)) {
                    deactivateGroup();
                }
            });

            relatedLinks.forEach((link) => {
                link?.addEventListener("mouseenter", activateGroup);
                link?.addEventListener("mouseleave", (event) => {
                    if (!shouldStayActive(event.relatedTarget)) {
                        deactivateGroup();
                    }
                });
            });
        });

        showLinks(null);
    });

});
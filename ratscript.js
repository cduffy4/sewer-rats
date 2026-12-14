const sewer = document.getElementById("sewer");
const rat = document.getElementById("rat");

// Create 8 rats
for (let i = 0; i < 8; i++) {

    const clone = rat.cloneNode(true);

    clone.removeAttribute("id");
    clone.className = "rat";

    // Position the rat randomly on sewer surface
    clone.style.top = (580 + Math.random() * 165) + "px";

    // Space rats evenly
    clone.style.animationDelay = (-i * 1.5) + "s";
    sewer.appendChild(clone);
}

// Remove original rat
rat.remove();
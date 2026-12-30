
const calendar = document.getElementById("calendar");

const overlay = document.getElementById("overlay");
const popupTitle = document.getElementById("popupTitle");
const popupContent = document.getElementById("popupContent");

const closePopup = document.getElementById("closePopup");
const nextButton = document.getElementById("nextButton");

// Each door has its own position and content.
// Positions are percentages of the background.

const doors = [
    { id: 1, x: 10, y: 20, title: "Door 1", content: "Surprise goes here!" },
    { id: 2, x: 25, y: 40, title: "Door 2", content: "Surprise goes here!" },
    { id: 3, x: 42, y: 15, title: "Door 3", content: "Surprise goes here!" },
    { id: 4, x: 60, y: 30, title: "Door 4", content: "Surprise goes here!" },
    { id: 5, x: 80, y: 15, title: "Door 5", content: "Surprise goes here!" },
    { id: 6, x: 15, y: 70, title: "Door 6", content: "Surprise goes here!" },
    { id: 7, x: 35, y: 65, title: "Door 7", content: "Surprise goes here!" },
    { id: 8, x: 55, y: 75, title: "Door 8", content: "Surprise goes here!" },
    { id: 9, x: 75, y: 60, title: "Door 9", content: "Surprise goes here!" },
    { id: 10, x: 90, y: 75, title: "Door 10", content: "Surprise goes here!" },
    { id: 11, x: 45, y: 45, title: "Door 11", content: "Surprise goes here!" },
    { id: 12, x: 68, y: 50, title: "Door 12", content: "Surprise goes here!" }
];

// Generate the doors

doors.forEach(door => {
    const button = document.createElement("button");

    button.className = "door";
    button.textContent = door.id;

    button.style.left = door.x + "%";
    button.style.top = door.y + "%";

    
    button.addEventListener("click", async () => {
        if (button.classList.contains("opening") ||
            button.classList.contains("opened")) {
            return;
        }
    
        button.classList.add("opening");
    
        spawnParticles(button);
    
        await new Promise(resolve =>
            setTimeout(resolve, 650)
        );
    
        button.classList.remove("opening");
        button.classList.add("opened");
    
        openDoor(door);
    });


    calendar.appendChild(button);
});

// Popup logic

function openDoor(door) {
    popupTitle.textContent = door.title;
    popupContent.textContent = door.content;

    overlay.classList.remove("hidden");
}

function hidePopup() {
    overlay.classList.add("hidden");
}

closePopup.addEventListener("click", hidePopup);
nextButton.addEventListener("click", hidePopup);

overlay.addEventListener("click", event => {
    if (event.target === overlay) {
        hidePopup();
    }
});


function spawnParticles(button) {
    const rect = button.getBoundingClientRect();
    const calendarRect = calendar.getBoundingClientRect();

    const centerX = rect.left - calendarRect.left + rect.width / 2;
    const centerY = rect.top - calendarRect.top + rect.height / 2;

    for (let i = 0; i < 18; i++) {
        const particle = document.createElement("span");

        particle.className = "particle";

        particle.style.left = centerX + "px";
        particle.style.top = centerY + "px";

        particle.style.setProperty(
            "--dx",
            (Math.random() * 140 - 70) + "px"
        );

        particle.style.setProperty(
            "--dy",
            (Math.random() * 140 - 100) + "px"
        );

        calendar.appendChild(particle);

        particle.addEventListener("animationend", () => {
            particle.remove();
        });
    }
}

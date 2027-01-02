
const calendar = document.getElementById("calendar");

const overlay = document.getElementById("overlay");
const popupTitle = document.getElementById("popupTitle");
const popupContent = document.getElementById("popupContent");

const closePopup = document.getElementById("closePopup");
const nextButton = document.getElementById("nextButton");

// Each door has its own position and content.
// Positions are percentages of the background.

const doors = [
    { id: 1,  x: 6,  y: 7,  doorType: "1", title: "Door 1",  content: "Surprise goes here!" },
    { id: 2,  x: 15, y: -3, doorType: "2", title: "Door 2",  content: "Surprise goes here!" },
    { id: 3,  x: 26, y: -1, doorType: "3", title: "Door 3",  content: "Surprise goes here!" },
    { id: 4,  x: 37, y: 4,  doorType: "1", title: "Door 4",  content: "Surprise goes here!" },
    { id: 5,  x: 47, y: 9,  doorType: "2", title: "Door 5",  content: "Surprise goes here!" },
    { id: 6,  x: 57, y: 4,  doorType: "3", title: "Door 21", content: "Surprise goes here!" },
    { id: 7,  x: 68, y: -1, doorType: "1", title: "Door 22", content: "Surprise goes here!" },
    { id: 8,  x: 79, y: -3, doorType: "2", title: "Door 23", content: "Surprise goes here!" },
    { id: 9,  x: 88, y: 7,  doorType: "3", title: "Door 7",  content: "Surprise goes here!" },
    { id: 10, x: 92, y: 21, doorType: "1", title: "Door 8",  content: "Surprise goes here!" },
    { id: 11, x: 90, y: 35, doorType: "2", title: "Door 9",  content: "Surprise goes here!" },
    { id: 12, x: 83, y: 47, doorType: "3", title: "Door 10", content: "Surprise goes here!" },
    { id: 13, x: 75, y: 58, doorType: "1", title: "Door 11", content: "Surprise goes here!" },
    { id: 14, x: 67, y: 69, doorType: "2", title: "Door 12", content: "Surprise goes here!" },
    { id: 15, x: 57, y: 78, doorType: "3", title: "Door 13", content: "Surprise goes here!" },
    { id: 16, x: 47, y: 84, doorType: "1", title: "Door 14", content: "Surprise goes here!" },
    { id: 17, x: 37, y: 78, doorType: "2", title: "Door 15", content: "Surprise goes here!" },
    { id: 18, x: 27, y: 69, doorType: "3", title: "Door 16", content: "Surprise goes here!" },
    { id: 19, x: 19, y: 58, doorType: "1", title: "Door 17", content: "Surprise goes here!" },
    { id: 20, x: 11, y: 47, doorType: "2", title: "Door 18", content: "Surprise goes here!" },
    { id: 21, x: 4,  y: 35, doorType: "3", title: "Door 19", content: "Surprise goes here!" },
    { id: 22, x: 2,  y: 21, doorType: "1", title: "Door 20", content: "Surprise goes here!" },
    { id: 23, x: 62, y: 39, doorType: "1", title: "Door 6",  content: "Surprise goes here!" },
    { id: 24, x: 32, y: 38, doorType: "3", title: "Door 24", content: "Surprise goes here!" },
    { id: 25, x: 47, y: 37, doorType: "2", title: "Door 25", content: "Surprise goes here!" }
];

function isDoorUnlocked(door) {
    const unlockDate = new Date(2027, 0, door.id);
    unlockDate.setHours(0, 0, 0, 0);

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return today >= unlockDate;
}

// Generate the doors

doors.forEach(door => {
	const button = document.createElement("button");

	button.style.backgroundImage = `url("mimiCalendarAssets/door${door.doorType}.png")`;
	button.style.backgroundSize = "contain";
	button.style.backgroundRepeat = "no-repeat";
	button.style.backgroundPosition = "center";

	button.className = "door";
	button.textContent = door.id;

	if (door.id >= 23 && door.id <= 24) {
		button.classList.add("big-door");
	} else if (door.id == 25) {
		button.classList.add("biggest-door");	
	}
	
	button.style.left = 485 + door.x * 9 + "px";
	button.style.top = door.y * 7 + "px";

	// Check whether the door is unlocked
    if (!isDoorUnlocked(door)) {
        button.classList.add("locked");
        button.title = "This door isn't available yet!";
    }
	
	button.addEventListener("click", async () => {
		
		// Check again when clicked
        if (!isDoorUnlocked(door)) {
            return;
        }
		
		if (button.classList.contains("opening")) {
			return;
		}

		button.classList.remove("locked");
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
	if (door.id == 1) {
        document.getElementById("letterOverlay")
            .classList.remove("hidden");

        return;
    } else if (door.id === 2) {
        openJar();
        return;
    } else if (door.id === 3) {
        openQuiz();
        return;
    }
	
    popupTitle.textContent = door.title;
    popupContent.textContent = door.content;

    overlay.classList.remove("hidden");
}

document.getElementById("closeLetter")
    .addEventListener("click", () => {
        document.getElementById("letterOverlay")
            .classList.add("hidden");
    });

function hidePopup() {
    overlay.classList.add("hidden");
	document.querySelector(".popup").classList.remove("jar-mode", "quiz-mode");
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

function updateCountdown() {
    const now = new Date();

    // January 1st, 2027
    const startDate = new Date(2027, 0, 1);
    startDate.setHours(0, 0, 0, 0);

    const today = new Date(now);
    today.setHours(0, 0, 0, 0);

    const daysPassed = Math.floor(
        (today - startDate) / 86400000
    );

    const nextDoor = Math.max(1, daysPassed + 2);

    if (nextDoor > 25) {
        document.getElementById("countdown").innerHTML =
            "<p>All surprises have been unlocked! ♡</p>";
        return;
    }

    const targetDate = new Date(2027, 0, nextDoor);
    const difference = targetDate - now;

    const days = Math.floor(difference / 86400000);
    const hours = Math.floor((difference % 86400000) / 3600000);
    const minutes = Math.floor((difference % 3600000) / 60000);
    const seconds = Math.floor((difference % 60000) / 1000);

    document.getElementById("days").textContent =
        String(days).padStart(2, "0");

    document.getElementById("hours").textContent =
        String(hours).padStart(2, "0");

    document.getElementById("minutes").textContent =
        String(minutes).padStart(2, "0");

    document.getElementById("seconds").textContent =
        String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);


const compliments = [
    "I love how you can make me smile even on my worst days.",
    "I love how you keep pushing despite everything.",
    "I love seeing your kindness, that you give to everyone",
    "I love how excited I get whenever I see a notification from you.",
    "I love texting you every single day.",
    "I love how you make even stupid conversations feel special.",
	"I love sharing my time with you.",
	"I love telling you about even the little things.",
	"I love listening to your stories.",
    "I love getting to know every little thing about you.",
    "You have no idea how much happiness you bring into my life."
];

function openJar() {
	document.querySelector(".popup").classList.add("jar-mode");
    popupContent.innerHTML = "";

    const jarPopup = document.createElement("div");
    jarPopup.className = "jar-popup";

    jarPopup.innerHTML = `
        <h2>A Jar For you</h2>

        <p class="jar-intro">A little collection of reasons why you're so special to me.</p>
        <p class = "jar-intro">Pick a little heart from the jar and see what it has to say.</p>

        <div class="jar-area">
            <img
                src="mimiCalendarAssets/jar.png"
                class="jar-image"
                alt="A jar full of little notes"
            >

            ${compliments.map((_, index) => `
                <button
                    class="jar-note"
                    data-index="${index}"
                    aria-label="Open reason ${index + 1}"
                >♡</button>
            `).join("")}
        </div>

        <div class="jar-counter">
            Pick any note
        </div>

        <div id="jarCompliment"></div>
    `;

    popupContent.appendChild(jarPopup);

    jarPopup.querySelectorAll(".jar-note").forEach(note => {
        note.addEventListener("click", () => {
            const index = Number(note.dataset.index);

            const complimentBox =
                jarPopup.querySelector("#jarCompliment");

            complimentBox.innerHTML = `
                <div class="jar-compliment">
                    <p>${compliments[index]}</p>
                    <small>Reason ${index + 1}</small>

                    <button class="jar-back">
                        Pick another note
                    </button>
                </div>
            `;

            jarPopup.querySelector(".jar-counter")
                .textContent = "A little reminder just for you :>";

            complimentBox.querySelector(".jar-back")
                .addEventListener("click", () => {
                    complimentBox.innerHTML = "";

                    jarPopup.querySelector(".jar-counter")
                        .textContent = "Pick any little note";
                });
        });
    });

    overlay.classList.remove("hidden");
}

const quizQuestions = [
    {
        question: "Okay let's start with an easy one :> What are my puppies' names?",
        answers: [
            {
                text: "Cherri & Ambi",
                correct: true,
                feedback: "If I'm feeling cute :>"
            },
            {
                text: "Ben & Dover",
                correct: false,
                feedback: "I mean if you wanna"
            },
            {
                text: "Cherry & Amber",
                correct: true,
                feedback: "Very good girls :>"
            },
            {
                text: "Dog 1 & Dog 2",
                correct: false,
                feedback: "No no, that's just for cows"
            }
        ]
    },

    {
        question: "Okay, okay, let's go harder. What's my favorite way of spending time?",
        answers: [
            {
                text: "Playing games on steam",
                correct: false,
                feedback: "Technically I like it, but not favoriteee :>"
            },
            {
                text: "Alone like a nugget",
                correct: false,
                feedback: "A lone nugget :> but no, no point for you"
            },
            {
                text: "With the puppies of course",
                correct: true,
                feedback: "There was a better answer, but fine, I'll give you that one :>"
            },
            {
                text: "Anything as long as it's with you",
                correct: true,
                feedback: "How'd you knoooow :>"
            }
        ]
    },

    {
        question: "What am I most likely to do at 3AM (my time)?",
        answers: [
            {
                text: "Overthinking absolutely everything",
                correct: false,
                feedback: "I don't usually do that :> I think"
            },
            {
                text: "Sleeping like a responsible human being",
                correct: true,
                feedback: "I MEAN MOST OF THE TIME"
            },
            {
                text: "Talk with you",
                correct: false,
                feedback: "Nope, not that late, I try to go to sleep earlier I think :>"
            },
            {
                text: "Playing stuff",
                correct: false,
                feedback: "Sometimeeees, but rarely oki?"
            }
        ]
    },

    {
        question: "Okay what am I like REALLY bad at?",
        answers: [
            {
                text: "Math",
                correct: false,
                feedback: "Nopeee :>"
            },
            {
                text: "Ping Pong",
                correct: false,
                feedback: "Hey I'm not the worst :>"
            },
            {
                text: "Minecraft",
                correct: false,
                feedback: "HEY I AM GOOD AT THIS GAME 😭"
            },
            {
                text: "Drawing",
                correct: true,
                feedback: "Ye I am fucking horrible"
            }
        ]
    },

    {
        question: "How many times have you jumped on my face?",
        answers: [
            {
                text: "1",
                correct: false,
                feedback: "I mean there was also that one time in Peak"
            },
            {
                text: "2",
                correct: true,
                feedback: "Yup :> Cruiser, Peak and I think that's all :>"
            },
            {
                text: "3",
                correct: false,
                feedback: "MAYBE, I'M NOT SURE, BUT I THINK TWO"
            },
            {
                text: "4",
                correct: false,
                feedback: "I wish"
            }
        ]
    },

    {
        question: "Who would win in a fight between us?",
        answers: [
            {
                text: "Me",
                correct: false,
                feedback: "I think I'd be scared to touch you"
            },
            {
                text: "You",
                correct: true,
                feedback: "Yeee you wanna beat my ass 😭"
            },
            {
                text: "It'd be a tie",
                correct: false,
                feedback: "I mean if you're feeling generous"
            },
            {
                text: "We wouldn't even fight",
                correct: false,
                feedback: "No, we definitely would, you wanna beat my ass"
            }
        ]
    },

    {
        question: "How do we spend most of our time together?",
        answers: [
            {
                text: "Yapping",
                correct: true,
                feedback: "Yeee even when we play we yap :>"
            },
            {
                text: "Sending reels",
                correct: false,
                feedback: "I mean I'll give you that we do that a lot, but not for eleven hours straight 😭"
            },
            {
                text: "PLAYING VIDEO GAMES",
                correct: false,
                feedback: "TECHNICALLY we yap while playing :>"
            },
            {
                text: "Texting",
                correct: false,
                feedback: "We still text a lot, but not as much as we yaaaaaaaaap :>"
            }
        ]
    },

    {
        question: "If I had to describe you in three words, what words do you think I'd use?",
        answers: [
            {
                text: "Autistic, Childish, Freaky",
                correct: false,
                feedback: "The most autistic and freaky person I've met :> Not childish tho"
            },
            {
                text: "Big, Normal, Responsible",
                correct: false,
                feedback: "BIG MIMI!!! Responsible mimi. Far from normal mimi :>"
            },
            {
                text: "Caring, Funny, Annoying",
                correct: false,
                feedback: "Caring and funny of course :> but you ain't that annoying :>"
            },
            {
                text: "Small, Pretty, Kind",
                correct: true,
                feedback: "Prettyyyyy :> and the other two :>>"
            }
        ]
    },

    {
        question: "How many puppies is the right amount of puppies?",
        answers: [
            {
                text: "One Puppy",
                correct: false,
                feedback: "I am sorry, but that is not enough puppies"
            },
            {
                text: "INFINITE PUPPIES!!!!!!",
                correct: false,
                feedback: "INFINITE PUPPIES!!!!!!!!!!!! Might be a bit hard to take care of tho"
            },
            {
                text: "Like a few puppies",
                correct: false,
                feedback: "Ye like a few puppies :>"
            },
            {
                text: "No puppies",
                correct: false,
                feedback: "WRONG, life is horrible with no puppies"
            }
        ]
    },

    {
        question: "Most important question, how pretty are you really?",
        answers: [
            {
                text: "Very pretty",
                correct: true,
                feedback: "Sure, I can agree with that :>"
            },
            {
                text: "The prettiest",
                correct: true,
                feedback: "YES YOU ARE!!!"
            },
            {
                text: "Not pretty",
                correct: false,
                feedback: "WRONG"
            },
            {
                text: "Ultra mega super pretty :>",
                correct: true,
                feedback: "HELL YEAH YOU ARE"
            }
        ]
    },
];

let currentQuestion = 0;
let quizScore = 0;

function openQuiz() {
    currentQuestion = 0;
    quizScore = 0;

    document.querySelector(".popup").classList.add("quiz-mode");

    popupTitle.textContent = "A little quiz for you :>";

    popupContent.innerHTML = `
        <div class="quiz-intro">
            <div class="quiz-intro-heart">♡</div>

            <h2>How well do you know me?</h2>

            <p>
                Haiiii!!! I made a little quiz for you, I hope you like it :>
            </p>

            <p>
                You better not choose anything wrong :> Good luck pookieeee ♡
            </p>

            <p class="quiz-intro-small">
                I hope you have fun ♡
            </p>

            <button id="startQuiz" class="quiz-next">
                Start the quiz ♡
            </button>
        </div>
    `;

    document.getElementById("startQuiz").addEventListener("click", () => {
        showQuizQuestion();
    });

    overlay.classList.remove("hidden");
}

function showQuizQuestion() {
    const question = quizQuestions[currentQuestion];

    popupContent.innerHTML = `
        <div class="quiz-container">

            <p class="quiz-progress">
                Question ${currentQuestion + 1} of ${quizQuestions.length}
            </p>

            <div class="quiz-progress-bar">
                <div style="width: ${
                    ((currentQuestion + 1) / quizQuestions.length) * 100
                }%"></div>
            </div>

            <h3 class="quiz-question">
                ${question.question}
            </h3>

            <div class="quiz-answers">
                ${question.answers.map((answer, index) => `
                    <button class="quiz-answer" data-index="${index}">
                        ${answer.text}
                    </button>
                `).join("")}
            </div>

            <div id="quizFeedback"></div>

        </div>
    `;

    popupContent.querySelectorAll(".quiz-answer")
        .forEach(button => {

            button.addEventListener("click", () => {
                selectQuizAnswer(Number(button.dataset.index));
            });

        });
}

function selectQuizAnswer(answerIndex) {
    const question = quizQuestions[currentQuestion];
    const answer = question.answers[answerIndex];

    if (answer.correct) {
        quizScore++;
    }

    // Disable all answers after choosing
    popupContent.querySelectorAll(".quiz-answer")
        .forEach(button => {
            button.disabled = true;

            if (Number(button.dataset.index) === answerIndex) {
                button.classList.add("selected");
            }
        });

    const feedback = document.getElementById("quizFeedback");

    feedback.innerHTML = `
        <div class="quiz-feedback">
            <h3>${answer.correct ? "♡ Correct! ♡" : "Oh nooo..."}</h3>

            <p>${answer.feedback}</p>

            <button id="quizNext" class="quiz-next">
                ${currentQuestion === quizQuestions.length - 1
                    ? "See results ♡"
                    : "Next question →"}
            </button>
        </div>
    `;

    document.getElementById("quizNext")
        .addEventListener("click", () => {

            currentQuestion++;

            if (currentQuestion < quizQuestions.length) {
                showQuizQuestion();
            } else {
                showQuizResults();
            }

        });
}

function showQuizResults() {
    popupContent.innerHTML = `
        <div class="quiz-results">

            <h2>You did it! ♡</h2>

            <p class="quiz-score">
                ${quizScore} / ${quizQuestions.length}
            </p>

            <p>
                ${quizScore === quizQuestions.length
                    ? "PERFECT SCORE!!! You really do know me :>"
                    : quizScore >= Math.ceil(quizQuestions.length / 2)
                        ? "You got some wrong. I'll give you a hug anyway ♡"
                        : "mimi IT WASN'T THAT HARD"}
            </p>

            <button class="quiz-next" id="quizFinish">
                Back to calendar ♡
            </button>

        </div>
    `;

    document.getElementById("quizFinish")
        .addEventListener("click", hidePopup);
}

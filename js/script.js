// About Me

const name = "Baah Kaakyire Katakyie";
const age = 17; // Replace 18 with your actual age
const programme = "Computer Engineering";

console.log(`My name is ${name}, and I study ${programme}.`);

const yearsUntil30 = 30 - age;

console.log(`I will turn 30 in ${yearsUntil30} years.`);

// Grade calculator

function getGrade(score) {
    if (score >= 80) {
        return "A";
    } else if (score >= 70) {
        return "B";
    } else if (score >= 60) {
        return "C";
    } else {
        return "F";
    }
}

const scores = [85, 72, 64, 91, 55];

for (const score of scores) {
    console.log(`Score: ${score}, Grade: ${getGrade(score)}`);
}

// Bonus: calculate the average score

function getAverage(scoreList) {
    let total = 0;

    for (const score of scoreList) {
        total += score;
    }

    return total / scoreList.length;
}

console.log(`Average score: ${getAverage(scores)}`);

// My Projects

const currentYear = new Date().getFullYear();

const projects = [
    {
        title: "FIGHTER - Game Life Simulator",
        description: "An action simulation game where two players battle until one is defeated.",
        year: 2026
    },
    {
        title: "About Me Website",
        description: "A personal website showcasing my hobbies, goals and skills.",
        year: 2026
    },
    {
        title: "Money Management App",
        description: "A planned application to help users track their income and expenses.",
        year: 2026
    }
];

// Display each project title using for...of

for (const project of projects) {
    console.log(project.title);
}

// Find projects from the current year

const projectsThisYear = projects.filter(
    project => project.year === currentYear
);

console.log("Projects from this year:", projectsThisYear);

// Convert project titles to uppercase

const uppercaseTitles = projects.map(
    project => project.title.toUpperCase()
);

console.log("Uppercase titles:", uppercaseTitles);

// My Skills

const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "Git",
    "Game Development"
];

const skillsList = document.getElementById("skills");

for (const skill of skillsList ? skills : []) {
    const listItem = document.createElement("li");
    listItem.textContent = skill;
    skillsList.appendChild(listItem);
}

// Dark mode

const themeButton = document.getElementById("theme-toggle");

function applyTheme(isDark) {
    document.body.classList.toggle("dark-mode", isDark);

    if (themeButton) {
        themeButton.textContent = isDark
            ? "Light Mode"
            : "Dark Mode";
    }
}

// Remember the user's choice
const savedTheme = localStorage.getItem("theme");

applyTheme(savedTheme === "dark");

// Switch between light and dark mode
if (themeButton) {
    themeButton.addEventListener("click", function () {
        const isDark = document.body.classList.contains("dark-mode");

        applyTheme(!isDark);

        localStorage.setItem("theme", !isDark ? "dark" : "light");
    });
}

// Project likes

const likeButton = document.getElementById("like-button");
const likeCount = document.getElementById("like-count");

let likes = 0;

if (likeButton && likeCount) {
    likeButton.addEventListener("click", function () {
        likes++;
        likeCount.textContent = likes;
    });
}

// Contact form validation

const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

if (contactForm && formStatus) contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const personName = document.getElementById("Name").value.trim();
    const email = document.getElementById("Email").value.trim();
    const message = document.getElementById("Message").value.trim();

    formStatus.style.color = "red";

    if (personName === "") {
        formStatus.textContent = "Please enter your name.";
        return;
    }

    if (!email.includes("@")) {
        formStatus.textContent = "Please enter an email containing @.";
        return;
    }

    if (message.length < 10) {
        formStatus.textContent =
            "Your message must contain at least 10 characters.";
        return;
    }

    formStatus.style.color = "green";
    formStatus.textContent = "Your form was validated successfully!";

    contactForm.reset();
});

// Fetch posts

const postsList = document.getElementById("posts-list");

async function loadPosts() {
    postsList.textContent = "Loading posts...";

    try {
        const response = await fetch(
            "https://jsonplaceholder.typicode.com/posts?_limit=5"
        );

        if (!response.ok) {
            throw new Error("Could not load posts.");
        }

        const posts = await response.json();

        postsList.textContent = "";

        for (const post of posts) {
            const card = document.createElement("div");
            const title = document.createElement("h3");

            card.classList.add("post-card");
            title.textContent = post.title;

            card.appendChild(title);
            postsList.appendChild(card);
        }
    } catch (error) {
        postsList.textContent = "Unable to load posts. Please try again.";
        console.error(error);
    }
}

if (postsList) loadPosts();

// Personal journal and project updates

const personalUpdates = [
    {
        title: "Starting FIGHTER",
        type: "Project Update",
        description: "I started developing FIGHTER, an action simulation game where two players battle until one is defeated."
    },
    {
        title: "Building My Portfolio",
        type: "Project Update",
        description: "I am learning HTML, CSS and JavaScript by building my own About Me website."
    },
    {
        title: "My Engineering Journey",
        type: "Personal Blog",
        description: "As a Computer Engineering student, I am exploring how programming can help me turn my ideas into useful applications."
    },
    {
        title: "Discovering Psychology",
        type: "Personal Blog",
        description: "Watching The Mentalist has encouraged me to learn more about human behaviour and psychology."
    },
    {
        title: "Ideas for Future Projects",
        type: "Project Update",
        description: "One of my future goals is to build money management software that helps people track their spending."
    }
];

const updatesList = document.getElementById("updates-list");

if (updatesList) {
    for (const update of personalUpdates) {
        const card = document.createElement("article");
        const title = document.createElement("h3");
        const category = document.createElement("p");
        const description = document.createElement("p");

        card.classList.add("update-card");

        title.textContent = update.title;
        category.textContent = update.type;
        description.textContent = update.description;

        card.append(title, category, description);
        updatesList.appendChild(card);
    }
}
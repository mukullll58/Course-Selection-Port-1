var courses = [
    {
        id: 1,
        name: "MATHS - 2 ",
        code: "MTH-002",
        desc: "Covers Linear Algebra and optimization techniques.",
        instructor: "Dr.Sharma",
        dept: "Mathematics Department",
        duration: "6 months"
    },
    {
        id: 2,
        name: "Python Programming",
        code: "CS3-105",
        desc: "Introduction to Python Programming and its applications.",
        instructor: "Prof. A. Gupta",
        dept: "Computer Science",
        duration: "6 months"
    },
    {
        id: 3,
        name: "Digital Logic gates",
        code: "CSE-103",
        desc: "Logic gates, combinational circuits, flip-flops and counters. Lab sessions included.",
        instructor: "Dr. K. Mehta",
        dept: "Electronics Dept.",
        duration: "5 months"
    },
    {
        id: 4,
        name: "Data Structures",
        code: "CS205",
        desc: "Arrays, stacks, queues, linked lists, trees and sorting. Focus on C programming.",
        instructor: "Dr. SSS",
        dept: "Computer Science",
        duration: "6 months"
    },
    {
        id: 5,
        name: "Physics - 2",
        code: "PHY-002",
        desc: "Optics, Quantum Mechanics, and Atomic Physics.",
        instructor: "Prof. A.K. Singh",
        dept: "Physics Department",
        duration: "4 months"
    }
];

var selectedId = null;


window.onload = function () {
    loadCourseCards();
    setupNavMenu();
    setupContactForm();
    setupScrollNav();
};


function loadCourseCards() {
    var grid = document.getElementById("courseGrid");
    grid.innerHTML = "";

    for (var i = 0; i < courses.length; i++) {
        var c = courses[i];

        var card = document.createElement("div");
        card.className = "course-card";
        card.setAttribute("data-id", c.id);

        card.innerHTML =
            "<h3>" + c.name + "</h3>" +
            "<p class='course-code'>" + c.code + "</p>" +
            "<p class='course-desc'>" + c.desc + "</p>" +
            "<div class='card-meta'>" +
            "<p><strong>Instructor:</strong> " + c.instructor + "</p>" +
            "<p><strong>Department:</strong> " + c.dept + "</p>" +
            "<p><strong>Duration:</strong> " + c.duration + "</p>" +
            "</div>" +
            "<button class='btn-select' onclick='selectCourse(" + c.id + ")'>Select Course</button>";

        grid.appendChild(card);
    }
}


function selectCourse(id) {
    selectedId = id;

    
    var cards = document.querySelectorAll(".course-card");
    for (var i = 0; i < cards.length; i++) {
        cards[i].classList.remove("selected");
    }

    
    var activeCard = document.querySelector('[data-id="' + id + '"]');
    if (activeCard) {
        activeCard.classList.add("selected");
    }

    var course = null;
    for (var j = 0; j < courses.length; j++) {
        if (courses[j].id === id) {
            course = courses[j];
            break;
        }
    }

    if (course) {
        var box = document.getElementById("selectionBox");
        var text = document.getElementById("selectionText");

        box.classList.add("visible");
        text.innerHTML =
            "<strong>" + course.name + "</strong> (" + course.code + ")<br>" +
            "Instructor: " + course.instructor + " | " +
            "Department: " + course.dept + " | " +
            "Duration: " + course.duration;

        box.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }

    var msg = document.getElementById("successMsg");
    msg.classList.add("show");
    setTimeout(function () {
        msg.classList.remove("show");
    }, 3000);
}

function setupNavMenu() {
    var btn = document.getElementById("menuBtn");
    var menu = document.getElementById("navMenu");

    btn.onclick = function () {
        menu.classList.toggle("open");
    };

    var links = menu.getElementsByTagName("a");
    for (var i = 0; i < links.length; i++) {
        links[i].onclick = function () {
            menu.classList.remove("open");
        };
    }
}

function setupScrollNav() {
    window.onscroll = function () {
        var sections = ["home", "courses", "about", "contact"];
        var links = document.querySelectorAll(".nav-link");
        var scrollPos = window.scrollY + 100;

        for (var i = 0; i < sections.length; i++) {
            var sec = document.getElementById(sections[i]);
            if (sec && scrollPos >= sec.offsetTop) {
                for (var j = 0; j < links.length; j++) {
                    links[j].classList.remove("active");
                    if (links[j].getAttribute("href") === "#" + sections[i]) {
                        links[j].classList.add("active");
                    }
                }
            }
        }
    };
}

function setupContactForm() {
    var form = document.getElementById("contactForm");
    form.onsubmit = function (e) {
        e.preventDefault();
        var name = document.getElementById("studentName").value;
        alert("Thank you " + name + "! Your message has been recorded.");
        form.reset();
    };
}

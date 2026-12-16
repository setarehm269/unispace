// UniSpace // ELEMENTS

const dashboardPage = document.getElementById("dashboard-page");
const tasksPage = document.getElementById("tasks-page");

const dashboardLink = document.getElementById("dashboard-link");
const tasksLink = document.getElementById("tasks-link");

const newTaskBtn = document.getElementById("new-task-btn");
const addTaskBtn = document.getElementById("add-task");

const taskForm = document.getElementById("task-form");
const newTaskForm = document.getElementById("new-task-form");

const cancelTask = document.getElementById("cancel-task");

const allTasks = document.getElementById("all-tasks");
const taskList = document.getElementById("task-list");
const taskCount = document.getElementById("task-count");

const filterButtons = document.querySelectorAll(".filter-btn");


// LOAD SAVED TASKS

let tasks = [];

try {
    const savedTasks = JSON.parse(localStorage.getItem("unispaceTasks"));

    if (Array.isArray(savedTasks)) {
        tasks = savedTasks;
    }
} catch (error) {
    tasks = [];
}

let currentFilter = "all";


// SAVE TASKS

function saveTasks() {
    localStorage.setItem("unispaceTasks", JSON.stringify(tasks));
}


// SHOW DASHBOARD
dashboardLink.addEventListener("click", function(event) {
    event.preventDefault();
    dashboardPage.classList.remove("hidden");
    tasksPage.classList.add("hidden");
    dashboardLink.classList.add("active");
    tasksLink.classList.remove("active");
    if (typeof updateTodayDashboard === "function") updateTodayDashboard();
});

// SHOW TASKS PAGE

tasksLink.addEventListener("click", function(event) {

    event.preventDefault();

    dashboardPage.classList.add("hidden");
    tasksPage.classList.remove("hidden");

    tasksLink.classList.add("active");
    dashboardLink.classList.remove("active");

});


// OPEN FORM

function openTaskForm() {

    dashboardPage.classList.add("hidden");
    tasksPage.classList.remove("hidden");

    dashboardLink.classList.remove("active");
    tasksLink.classList.add("active");

    taskForm.classList.remove("hidden");

    document.getElementById("task-title").focus();
}

newTaskBtn.addEventListener("click", openTaskForm);
addTaskBtn.addEventListener("click", openTaskForm);


// CLOSE FORM

cancelTask.addEventListener("click", function() {

    taskForm.classList.add("hidden");
    newTaskForm.reset();

});


// ADD NEW TASK

newTaskForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const title = document.getElementById("task-title").value.trim();

    const subject = document.getElementById("task-subject").value;

    const date = document.getElementById("task-date").value;

    if (title === "" || date === "") {
        return;
    }

    const task = {
        id: Date.now() + Math.random(),
        title: title,
        subject: subject,
        date: date,
        completed: false
    };

    tasks.push(task);

    saveTasks();
    renderTasks();

    newTaskForm.reset();
    taskForm.classList.add("hidden");

});


// DELETE TASK

function deleteTask(id) {

    tasks = tasks.filter(function(task) {
        return task.id !== id;
    });

    saveTasks();
    renderTasks();

}


// COMPLETE TASK

function toggleTask(id) {

    tasks.forEach(function(task) {

        if (task.id === id) {
            task.completed = !task.completed;
        }

    });

    saveTasks();
    renderTasks();

}


// RENDER TASKS

function renderTasks() {

    allTasks.innerHTML = "";
    taskList.innerHTML = "";

    let pendingCount = 0;

    tasks.forEach(function(task) {

        if (!task.completed) {
            pendingCount++;
        }

    });

    taskCount.textContent = pendingCount;


    // DASHBOARD TASKS

    tasks.filter(function(task) {
        return !task.completed;
    }).slice(0, 3).forEach(function(task) {

        const li = document.createElement("li");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";

        checkbox.addEventListener("change", function() {
            toggleTask(task.id);
        });

        const text = document.createElement("span");
        text.textContent = task.title;

        li.appendChild(checkbox);
        li.appendChild(text);

        taskList.appendChild(li);

    });


    // FILTER TASKS

    let filteredTasks = tasks.filter(function(task) {

        if (currentFilter === "pending") {
            return !task.completed;
        }

        if (currentFilter === "completed") {
            return task.completed;
        }

        return true;

    });


    if (filteredTasks.length === 0) {

        const message = document.createElement("p");
        message.className = "empty-message";
        message.textContent = "Aucune tÃ¢che Ã  afficher.";

        allTasks.appendChild(message);
        return;

    }


    // CREATE TASK CARDS

    filteredTasks.forEach(function(task) {

        const card = document.createElement("div");
        card.className = "task-item";

        if (task.completed) {
            card.classList.add("completed");
        }

        const info = document.createElement("div");
        info.className = "task-info";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        checkbox.addEventListener("change", function() {
            toggleTask(task.id);
        });

        const details = document.createElement("div");

        const title = document.createElement("h3");
        title.textContent = task.title;

        const description = document.createElement("p");
        description.textContent = task.subject + " â€¢ " + task.date;

        details.appendChild(title);
        details.appendChild(description);

        info.appendChild(checkbox);
        info.appendChild(details);

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "Supprimer";

        deleteButton.addEventListener("click", function() {
            deleteTask(task.id);
        });

        card.appendChild(info);
        card.appendChild(deleteButton);

        allTasks.appendChild(card);

    });

}


// FILTER BUTTONS

filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        filterButtons.forEach(function(btn) {
            btn.classList.remove("selected");
        });

        button.classList.add("selected");

        currentFilter = button.dataset.filter;

        renderTasks();

    });

});


// FIRST DISPLAY

renderTasks();
dashboardPage.classList.remove("hidden");
tasksPage.classList.add("hidden");
// ===== SCHEDULE PAGE =====

const schedulePage = document.getElementById("schedule-page");
const scheduleLink = document.getElementById("schedule-link");

const newCourseBtn = document.getElementById("new-course-btn");
const courseForm = document.getElementById("course-form");
const newCourseForm = document.getElementById("new-course-form");
const cancelCourse = document.getElementById("cancel-course");

const scheduleGrid = document.getElementById("schedule-grid");


// LOAD COURSES

let courses = [];

try {
    const savedCourses = JSON.parse(
        localStorage.getItem("unispaceCourses")
    );

    if (Array.isArray(savedCourses)) {
        courses = savedCourses;
    }

} catch (error) {
    courses = [];
}


// SAVE COURSES

function saveCourses() {
    localStorage.setItem(
        "unispaceCourses",
        JSON.stringify(courses)
    );
}


// SHOW SCHEDULE PAGE

scheduleLink.addEventListener("click", function(event) {

    event.preventDefault();

    dashboardPage.classList.add("hidden");
    tasksPage.classList.add("hidden");
    schedulePage.classList.remove("hidden");

    dashboardLink.classList.remove("active");
    tasksLink.classList.remove("active");
    scheduleLink.classList.add("active");

});


// UPDATE EXISTING NAVIGATION

dashboardLink.addEventListener("click", function() {
    schedulePage.classList.add("hidden");
    scheduleLink.classList.remove("active");
});

tasksLink.addEventListener("click", function() {
    schedulePage.classList.add("hidden");
    scheduleLink.classList.remove("active");
});


// OPEN COURSE FORM

newCourseBtn.addEventListener("click", function() {
    courseForm.classList.remove("hidden");
    document.getElementById("course-name").focus();
});


// CLOSE COURSE FORM

cancelCourse.addEventListener("click", function() {
    courseForm.classList.add("hidden");
    newCourseForm.reset();
});


// ADD COURSE

newCourseForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("course-name").value.trim();
    const day = document.getElementById("course-day").value;
    const start = document.getElementById("course-start").value;
    const end = document.getElementById("course-end").value;
    const room = document.getElementById("course-room").value.trim();

    if (name === "" || room === "" || start === "" || end === "") {
        return;
    }

    if (end <= start) {
        alert("L'heure de fin doit Ãªtre aprÃ¨s l'heure de dÃ©but.");
        return;
    }

    const course = {
        id: Date.now() + Math.random(),
        name: name,
        day: day,
        start: start,
        end: end,
        room: room
    };

    courses.push(course);

    saveCourses();
    renderCourses();
    updateTodayDashboard();

    newCourseForm.reset();
    courseForm.classList.add("hidden");

});


// DELETE COURSE

function deleteCourse(id) {

    courses = courses.filter(function(course) {
        return course.id !== id;
    });

    saveCourses();
    renderCourses();
    updateTodayDashboard();

}


// DISPLAY COURSES

function renderCourses() {

    const columns = document.querySelectorAll(".day-column");

    columns.forEach(function(column) {

        const day = column.dataset.day;
        const container = column.querySelector(".day-courses");

        container.innerHTML = "";

        const dayCourses = courses.filter(function(course) {
            return course.day === day;
        });

        dayCourses.sort(function(a, b) {
            return a.start.localeCompare(b.start);
        });

        if (dayCourses.length === 0) {

            const message = document.createElement("p");
            message.className = "no-course";
            message.textContent = "Aucun cours";

            container.appendChild(message);

        }

        dayCourses.forEach(function(course) {

            const card = document.createElement("div");
            card.className = "schedule-course";

            const time = document.createElement("p");
            time.className = "course-time";
            time.textContent = course.start + " - " + course.end;

            const title = document.createElement("h4");
            title.textContent = course.name;

            const room = document.createElement("p");
            room.className = "room";
            room.textContent = "Salle " + course.room;

            const deleteButton = document.createElement("button");
            deleteButton.type = "button";
            deleteButton.className = "schedule-delete";
            deleteButton.textContent = "Supprimer";

            deleteButton.addEventListener("click", function() {
                deleteCourse(course.id);
            });

            card.appendChild(time);
            card.appendChild(title);
            card.appendChild(room);
            card.appendChild(deleteButton);

            container.appendChild(card);

        });

    });

}


// FIRST DISPLAY

renderCourses();
// ===== TIME OPTIONS =====

function generateTimeOptions(selectId) {

    const select = document.getElementById(selectId);

    for (let hour = 0; hour < 24; hour++) {

        for (let minute = 0; minute < 60; minute += 15) {

            const h = String(hour).padStart(2, "0");
            const m = String(minute).padStart(2, "0");

            const time = h + ":" + m;

            const option = document.createElement("option");

            option.value = time;
            option.textContent = time;

            select.appendChild(option);
        }
    }
}

generateTimeOptions("course-start");
generateTimeOptions("course-end");
// ===== SUBJECTS AND NOTES =====

// ELEMENTS

const subjectsPage = document.getElementById("subjects-page");
const subjectsLink = document.getElementById("subjects-link");

const newSubjectBtn = document.getElementById("new-subject-btn");
const subjectForm = document.getElementById("subject-form");
const newSubjectForm = document.getElementById("new-subject-form");
const cancelSubject = document.getElementById("cancel-subject");

const subjectsGrid = document.getElementById("subjects-grid");

const notesSection = document.getElementById("notes-section");
const notesSubjectTitle = document.getElementById("notes-subject-title");
const backToSubjects = document.getElementById("back-to-subjects");

const newNoteForm = document.getElementById("new-note-form");
const notesList = document.getElementById("notes-list");
const saveNoteBtn = document.getElementById("save-note-btn");
const cancelNoteEdit = document.getElementById("cancel-note-edit");


// LOAD DATA

function loadArray(key) {
    try {
        const data = JSON.parse(localStorage.getItem(key));
        return Array.isArray(data) ? data : [];
    } catch (error) {
        return [];
    }
}

let subjects = loadArray("unispaceSubjects");
let notes = loadArray("unispaceNotes");

let selectedSubjectId = null;
let editingNoteId = null;


// SAVE DATA

function saveSubjects() {
    localStorage.setItem("unispaceSubjects", JSON.stringify(subjects));
}

function saveNotes() {
    localStorage.setItem("unispaceNotes", JSON.stringify(notes));
}


// NAVIGATION

function hideSubjectsPage() {
    subjectsPage.classList.add("hidden");
    subjectsLink.classList.remove("active");
}

subjectsLink.addEventListener("click", function(event) {
    event.preventDefault();

    dashboardPage.classList.add("hidden");
    tasksPage.classList.add("hidden");
    schedulePage.classList.add("hidden");
    subjectsPage.classList.remove("hidden");

    dashboardLink.classList.remove("active");
    tasksLink.classList.remove("active");
    scheduleLink.classList.remove("active");
    subjectsLink.classList.add("active");
});

dashboardLink.addEventListener("click", hideSubjectsPage);
tasksLink.addEventListener("click", hideSubjectsPage);
scheduleLink.addEventListener("click", hideSubjectsPage);


// OPEN SUBJECT FORM

newSubjectBtn.addEventListener("click", function() {
    subjectForm.classList.remove("hidden");
    document.getElementById("subject-name").focus();
});

cancelSubject.addEventListener("click", function() {
    subjectForm.classList.add("hidden");
    newSubjectForm.reset();
});


// ADD SUBJECT

newSubjectForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("subject-name").value.trim();
    const color = document.getElementById("subject-color").value;

    if (name === "") {
        return;
    }

    const subject = {
        id: Date.now() + Math.random(),
        name: name,
        color: color
    };

    subjects.push(subject);

    saveSubjects();
    renderSubjects();

    newSubjectForm.reset();
    subjectForm.classList.add("hidden");
});


// DELETE SUBJECT

function deleteSubject(id) {
    if (!confirm("Supprimer cette matiÃ¨re et toutes ses notes ?")) {
        return;
    }

    subjects = subjects.filter(function(subject) {
        return subject.id !== id;
    });

    notes = notes.filter(function(note) {
        return note.subjectId !== id;
    });

    saveSubjects();
    saveNotes();
    renderSubjects();
}


// DISPLAY SUBJECTS

function renderSubjects() {
    subjectsGrid.innerHTML = "";

    if (subjects.length === 0) {
        const message = document.createElement("p");
        message.className = "empty-message";
        message.textContent = "Aucune matiÃ¨re ajoutÃ©e.";
        subjectsGrid.appendChild(message);
        return;
    }

    subjects.forEach(function(subject) {
        const card = document.createElement("div");
        card.className = "subject-card";

        const colorBar = document.createElement("div");
        colorBar.className = "subject-color";
        colorBar.style.backgroundColor = subject.color;

        const title = document.createElement("h3");
        title.textContent = subject.name;

        const count = document.createElement("p");
        const numberOfNotes = notes.filter(function(note) {
            return note.subjectId === subject.id;
        }).length;

        count.textContent = numberOfNotes + " note(s)";

        const actions = document.createElement("div");
        actions.className = "subject-actions";

        const openButton = document.createElement("button");
        openButton.className = "open-subject";
        openButton.textContent = "Ouvrir";

        openButton.addEventListener("click", function() {
            openSubject(subject.id);
        });

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-subject";
        deleteButton.textContent = "Supprimer";

        deleteButton.addEventListener("click", function() {
            deleteSubject(subject.id);
        });

        actions.appendChild(openButton);
        actions.appendChild(deleteButton);

        card.appendChild(colorBar);
        card.appendChild(title);
        card.appendChild(count);
        card.appendChild(actions);

        subjectsGrid.appendChild(card);
    });
}


// OPEN SUBJECT NOTES

function openSubject(id) {
    const subject = subjects.find(function(item) {
        return item.id === id;
    });

    if (!subject) {
        return;
    }

    selectedSubjectId = id;
    editingNoteId = null;

    newNoteForm.reset();
    saveNoteBtn.textContent = "Enregistrer la note";
    cancelNoteEdit.classList.add("hidden");

    notesSubjectTitle.textContent = subject.name;

    subjectsGrid.classList.add("hidden");
    newSubjectBtn.classList.add("hidden");
    subjectForm.classList.add("hidden");
    notesSection.classList.remove("hidden");

    renderNotes();
}


// BACK TO SUBJECTS

backToSubjects.addEventListener("click", function() {
    notesSection.classList.add("hidden");
    subjectsGrid.classList.remove("hidden");
    newSubjectBtn.classList.remove("hidden");

    selectedSubjectId = null;
    editingNoteId = null;

    newNoteForm.reset();
    saveNoteBtn.textContent = "Enregistrer la note";
    cancelNoteEdit.classList.add("hidden");

    renderSubjects();
});


// ADD OR EDIT NOTE

newNoteForm.addEventListener("submit", function(event) {
    event.preventDefault();

    if (selectedSubjectId === null) {
        return;
    }

    const title = document.getElementById("note-title").value.trim();
    const content = document.getElementById("note-content").value.trim();

    if (title === "" || content === "") {
        return;
    }

    if (editingNoteId !== null) {
        const note = notes.find(function(item) {
            return item.id === editingNoteId;
        });

        if (note) {
            note.title = title;
            note.content = content;
        }
    } else {
        notes.push({
            id: Date.now() + Math.random(),
            subjectId: selectedSubjectId,
            title: title,
            content: content
        });
    }

    saveNotes();

    editingNoteId = null;
    newNoteForm.reset();
    saveNoteBtn.textContent = "Enregistrer la note";
    cancelNoteEdit.classList.add("hidden");

    renderNotes();
});


// CANCEL EDIT

cancelNoteEdit.addEventListener("click", function() {
    editingNoteId = null;
    newNoteForm.reset();
    saveNoteBtn.textContent = "Enregistrer la note";
    cancelNoteEdit.classList.add("hidden");
});


// EDIT NOTE

function editNote(id) {
    const note = notes.find(function(item) {
        return item.id === id;
    });

    if (!note || note.subjectId !== selectedSubjectId) {
        return;
    }

    editingNoteId = id;

    document.getElementById("note-title").value = note.title;
    document.getElementById("note-content").value = note.content;

    saveNoteBtn.textContent = "Enregistrer les modifications";
    cancelNoteEdit.classList.remove("hidden");

    newNoteForm.scrollIntoView({ behavior: "smooth" });
}


// DELETE NOTE

function deleteNote(id) {
    if (!confirm("Supprimer cette note ?")) {
        return;
    }

    notes = notes.filter(function(note) {
        return note.id !== id;
    });

    if (editingNoteId === id) {
        editingNoteId = null;
        newNoteForm.reset();
        saveNoteBtn.textContent = "Enregistrer la note";
        cancelNoteEdit.classList.add("hidden");
    }

    saveNotes();
    renderNotes();
}


// DISPLAY NOTES

function renderNotes() {
    notesList.innerHTML = "";

    const subjectNotes = notes.filter(function(note) {
        return note.subjectId === selectedSubjectId;
    });

    if (subjectNotes.length === 0) {
        const message = document.createElement("p");
        message.className = "empty-message";
        message.textContent = "Aucune note pour cette matiÃ¨re.";
        notesList.appendChild(message);
        return;
    }

    subjectNotes.forEach(function(note) {
        const card = document.createElement("div");
        card.className = "note-card";

        const title = document.createElement("h3");
        title.textContent = note.title;

        const content = document.createElement("p");
        content.textContent = note.content;

        const actions = document.createElement("div");
        actions.className = "note-actions";

        const editButton = document.createElement("button");
        editButton.className = "edit-note";
        editButton.textContent = "Modifier";

        editButton.addEventListener("click", function() {
            editNote(note.id);
        });

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-note";
        deleteButton.textContent = "Supprimer";

        deleteButton.addEventListener("click", function() {
            deleteNote(note.id);
        });

        actions.appendChild(editButton);
        actions.appendChild(deleteButton);

        card.appendChild(title);
        card.appendChild(content);
        card.appendChild(actions);

        notesList.appendChild(card);
    });
}


// FIRST DISPLAY

renderSubjects();
// ===== FOCUS MODE =====

// ELEMENTS

const focusPage = document.getElementById("focus-page");
const focusLink = document.getElementById("focus-link");

const studyModeBtn = document.getElementById("study-mode");
const breakModeBtn = document.getElementById("break-mode");

const timerDisplay = document.getElementById("timer-display");
const timerCircle = document.getElementById("timer-circle");
const timerLabel = document.getElementById("timer-label");
const timerStatus = document.getElementById("timer-status");

const startTimerBtn = document.getElementById("start-timer");
const pauseTimerBtn = document.getElementById("pause-timer");
const resetTimerBtn = document.getElementById("reset-timer");

const sessionsCount = document.getElementById("sessions-count");
const focusTotal = document.getElementById("focus-total");


// TIMER SETTINGS

const STUDY_TIME = 25 * 60;
const BREAK_TIME = 5 * 60;

let timerMode = "study";
let timeLeft = STUDY_TIME;
let timerInterval = null;
let timerEndTime = null;


// TODAY'S DATE

function getTodayKey() {
    const now = new Date();

    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");

    return year + "-" + month + "-" + day;
}


// LOAD STATISTICS

let focusStats;

try {
    focusStats = JSON.parse(localStorage.getItem("unispaceFocusStats"));
} catch (error) {
    focusStats = null;
}

if (
    !focusStats ||
    focusStats.date !== getTodayKey()
) {
    focusStats = {
        date: getTodayKey(),
        sessions: 0,
        minutes: 0
    };
}


// SAVE STATISTICS

function saveFocusStats() {
    localStorage.setItem(
        "unispaceFocusStats",
        JSON.stringify(focusStats)
    );
}


// DISPLAY STATISTICS

function updateFocusStats() {

    if (focusStats.date !== getTodayKey()) {
        focusStats = {
            date: getTodayKey(),
            sessions: 0,
            minutes: 0
        };
        saveFocusStats();
    }

    sessionsCount.textContent = focusStats.sessions;
    focusTotal.textContent = focusStats.minutes + " min";

    // Dashboard statistic
    const dashboardFocus = document.querySelector(".stats .card:nth-child(3) h2");

    if (dashboardFocus) {
        const hours = Math.floor(focusStats.minutes / 60);
        const minutes = focusStats.minutes % 60;

        dashboardFocus.textContent = hours + "h " + minutes + "m";
    }
}


// SHOW FOCUS PAGE

focusLink.addEventListener("click", function(event) {

    event.preventDefault();

    dashboardPage.classList.add("hidden");
    tasksPage.classList.add("hidden");
    schedulePage.classList.add("hidden");
    subjectsPage.classList.add("hidden");

    focusPage.classList.remove("hidden");

    dashboardLink.classList.remove("active");
    tasksLink.classList.remove("active");
    scheduleLink.classList.remove("active");
    subjectsLink.classList.remove("active");

    focusLink.classList.add("active");

    updateFocusStats();
});


// HIDE FOCUS WHEN NAVIGATING

function hideFocusPage() {
    focusPage.classList.add("hidden");
    focusLink.classList.remove("active");
}

dashboardLink.addEventListener("click", hideFocusPage);
tasksLink.addEventListener("click", hideFocusPage);
scheduleLink.addEventListener("click", hideFocusPage);
subjectsLink.addEventListener("click", hideFocusPage);


// DISPLAY TIMER

function updateTimerDisplay() {

    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    timerDisplay.textContent =
        String(minutes).padStart(2, "0") +
        ":" +
        String(seconds).padStart(2, "0");

    const totalTime =
        timerMode === "study" ? STUDY_TIME : BREAK_TIME;

    const progress = ((totalTime - timeLeft) / totalTime) * 100;

    const color =
        timerMode === "study" ? "#596B50" : "#722F40";

    timerCircle.style.background =
        "conic-gradient(" +
        color + " " + progress + "%, " +
        "#E5DFD5 " + progress + "%)";
}


// STOP TIMER INTERVAL

function stopTimer() {

    if (timerInterval !== null) {
        clearInterval(timerInterval);
        timerInterval = null;
    }

    timerEndTime = null;
}


// TIMER COMPLETED

function completeTimer() {

    stopTimer();
    timeLeft = 0;

    updateTimerDisplay();

    if (timerMode === "study") {

        updateFocusStats();

        focusStats.sessions++;
        focusStats.minutes += 25;

        saveFocusStats();
        updateFocusStats();

        timerStatus.textContent = "Bravo ! Session terminÃ©e ðŸŽ‰";

    } else {

        timerStatus.textContent = "Pause terminÃ©e !";

    }

}


// START TIMER

startTimerBtn.addEventListener("click", function() {

    if (timerInterval !== null || timeLeft === 0) {
        return;
    }

    timerEndTime = Date.now() + timeLeft * 1000;

    timerStatus.textContent = "Concentration en cours...";

    if (timerMode === "break") {
        timerStatus.textContent = "Profite de ta pause â˜•";
    }

    timerInterval = setInterval(function() {

        timeLeft = Math.max(
            0,
            Math.ceil((timerEndTime - Date.now()) / 1000)
        );

        updateTimerDisplay();

        if (timeLeft <= 0) {
            completeTimer();
        }

    }, 250);

});


// PAUSE TIMER

pauseTimerBtn.addEventListener("click", function() {

    if (timerInterval === null) {
        return;
    }

    timeLeft = Math.max(
        0,
        Math.ceil((timerEndTime - Date.now()) / 1000)
    );

    stopTimer();
    updateTimerDisplay();

    timerStatus.textContent = "En pause";

});


// RESET TIMER

resetTimerBtn.addEventListener("click", function() {

    stopTimer();

    timeLeft =
        timerMode === "study" ? STUDY_TIME : BREAK_TIME;

    timerStatus.textContent = "PrÃªte Ã  commencer ?";

    updateTimerDisplay();

});


// CHANGE TIMER MODE

function changeTimerMode(mode) {

    stopTimer();

    timerMode = mode;

    timeLeft =
        mode === "study" ? STUDY_TIME : BREAK_TIME;

    studyModeBtn.classList.toggle(
        "selected-mode",
        mode === "study"
    );

    breakModeBtn.classList.toggle(
        "selected-mode",
        mode === "break"
    );

    timerLabel.textContent =
        mode === "study" ? "FOCUS TIME" : "BREAK TIME";

    timerStatus.textContent = "PrÃªte Ã  commencer ?";

    updateTimerDisplay();

}

studyModeBtn.addEventListener("click", function() {
    changeTimerMode("study");
});

breakModeBtn.addEventListener("click", function() {
    changeTimerMode("break");
});


// FIRST DISPLAY

updateTimerDisplay();
updateFocusStats();
// ==============================
// SMART DASHBOARD
// TODAY'S COURSES
// ==============================

// ELEMENTS

const todayCoursesCount = document.getElementById(
    "today-courses-count"
);

const todayCoursesContainer = document.getElementById(
    "today-courses"
);


// FRENCH DAYS

const frenchDays = [
    "Dimanche",
    "Lundi",
    "Mardi",
    "Mercredi",
    "Jeudi",
    "Vendredi",
    "Samedi"
];


// GET TODAY'S COURSES

function getTodayCourses() {

    const today = new Date();

    const todayName = frenchDays[today.getDay()];

    const todayCourses = courses.filter(function(course) {

        return course.day === todayName;

    });

    todayCourses.sort(function(a, b) {

        return a.start.localeCompare(b.start);

    });

    return todayCourses;

}


// UPDATE DASHBOARD

function updateTodayDashboard() {

    const todayCourses = getTodayCourses();

    // UPDATE NUMBER

    todayCoursesCount.textContent = todayCourses.length;

    // CLEAR OLD COURSES

    todayCoursesContainer.innerHTML = "";


    // NO COURSES TODAY

    if (todayCourses.length === 0) {

        const message = document.createElement("p");

        message.className = "no-course";

        message.textContent = "Aucun cours aujourd'hui ðŸŒ¿";

        todayCoursesContainer.appendChild(message);

        return;

    }


    // DISPLAY TODAY'S COURSES

    todayCourses.forEach(function(course) {

        const courseCard = document.createElement("div");

        courseCard.className = "course";


        const time = document.createElement("span");

        time.textContent =
            course.start + " - " + course.end;


        const title = document.createElement("h3");

        title.textContent = course.name;


        const room = document.createElement("p");

        room.textContent = "Salle " + course.room;


        courseCard.appendChild(time);

        courseCard.appendChild(title);

        courseCard.appendChild(room);


        todayCoursesContainer.appendChild(courseCard);

    });

}


// FIRST DISPLAY
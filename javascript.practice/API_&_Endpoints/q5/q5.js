let daySelect = document.getElementById("day");
let timetable = document.getElementById("timetable");

async function loadTimetable() {
    let selectedDay = daySelect.value;

    timetable.textContent = "Loading timetable...";

    try {
        let response = await fetch(
            "http://localhost:3005/timetable?day=" + selectedDay
        );

        if (!response.ok) {
            throw new Error("Unable to fetch timetable.");
        }

        let classes = await response.json();

        timetable.innerHTML = "";

        if (classes.length === 0) {
            timetable.textContent = "No classes scheduled for this day.";
            return;
        }

        classes.forEach(function (item) {
            let div = document.createElement("div");
            div.className = "class-item";

            let subject = document.createElement("h3");
            subject.textContent = item.subject;

            let faculty = document.createElement("p");
            faculty.textContent = "Faculty: " + item.faculty;

            let time = document.createElement("p");
            time.textContent = "Time: " + item.time;

            div.append(subject, faculty, time);
            timetable.appendChild(div);
        });

    } catch (error) {
        timetable.textContent = "Error loading timetable.";
    }
}

daySelect.addEventListener("change", loadTimetable);

loadTimetable();
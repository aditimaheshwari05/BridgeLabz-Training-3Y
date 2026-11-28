$(document).ready(function () {
    function loadTasks() {
        let priority = $("#priority").val();
        let status = $("#status").val();

        let filters = {};

        if (priority !== "") {
            filters.priority = priority;
        }

        if (status !== "") {
            filters.completed = status;
        }

        $("#tasks").html("Loading tasks...");

        $.ajax({
            url: "http://localhost:3003/tasks",
            method: "GET",
            data: filters,

            success: function (tasks) {
                $("#tasks").empty();

                if (tasks.length === 0) {
                    $("#tasks").html("<p>No tasks found.</p>");
                    return;
                }

                tasks.forEach(function (task) {
                    let buttonText = task.completed ? "Completed" : "Mark Completed";

                    $("#tasks").append(`
                        <div class="task">
                            <h3>${task.title}</h3>
                            <p>Priority: ${task.priority}</p>
                            <p>Status: ${task.completed ? "Completed" : "Pending"}</p>
                            <button class="complete"
                                data-id="${task.id}"
                                ${task.completed ? "disabled" : ""}>
                                ${buttonText}
                            </button>
                        </div>
                    `);
                });
            },

            error: function () {
                $("#tasks").html("<p>Unable to load tasks.</p>");
            }
        });
    }

    $("#priority, #status").on("change", loadTasks);

    $("#tasks").on("click", ".complete", function () {
        let id = $(this).data("id");

        $.ajax({
            url: "http://localhost:3003/tasks/" + id,
            method: "PATCH",
            contentType: "application/json",
            data: JSON.stringify({ completed: true }),

            success: function () {
                loadTasks();
            },

            error: function () {
                alert("Unable to update task.");
            }
        });
    });

    loadTasks();
});
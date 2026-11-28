let employeeContainer = document.getElementById("employees");

function loadEmployees() {
    let xhr = new XMLHttpRequest();

    xhr.open("GET", "http://localhost:3002/employees", true);

    xhr.onload = function () {
        if (xhr.status >= 200 && xhr.status < 300) {
            let employees = JSON.parse(xhr.responseText);
            employeeContainer.innerHTML = "";

            employees.forEach(function (employee) {
                let div = document.createElement("div");
                div.className = "employee";
                div.id = "employee-" + employee.id;

                div.innerHTML = `
                    <h3>${employee.name}</h3>
                    <p>Department: ${employee.department}</p>
                    <p>Status: <span id="status-${employee.id}">${employee.status}</span></p>
                    <button onclick="updateStatus('${employee.id}', '${employee.status}')">
                        Change Status
                    </button>
                `;

                employeeContainer.appendChild(div);
            });
        } else {
            employeeContainer.textContent = "Unable to load employees.";
        }
    };

    xhr.onerror = function () {
        employeeContainer.textContent = "Network error.";
    };

    xhr.send();
}

function updateStatus(id, currentStatus) {
    let newStatus = currentStatus === "Active" ? "Inactive" : "Active";
    let statusElement = document.getElementById("status-" + id);

    statusElement.textContent = newStatus;

    let xhr = new XMLHttpRequest();

    xhr.open("PATCH", "http://localhost:3002/employees/" + id, true);
    xhr.setRequestHeader("Content-Type", "application/json");

    xhr.onload = function () {
        if (xhr.status < 200 || xhr.status >= 300) {
            statusElement.textContent = currentStatus;
            alert("Unable to update status.");
        }
    };

    xhr.onerror = function () {
        statusElement.textContent = currentStatus;
        alert("Network error. Status reverted.");
    };

    xhr.send(JSON.stringify({ status: newStatus }));
}

loadEmployees();
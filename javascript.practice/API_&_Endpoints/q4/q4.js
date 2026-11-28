async function loadDashboard() {
    try {
        let [usersResponse, ordersResponse, productsResponse] =
            await Promise.all([
                fetch("http://localhost:3004/users"),
                fetch("http://localhost:3004/orders"),
                fetch("http://localhost:3004/products")
            ]);

        if (!usersResponse.ok || !ordersResponse.ok || !productsResponse.ok) {
            throw new Error("One or more APIs failed.");
        }

        let [users, orders, products] = await Promise.all([
            usersResponse.json(),
            ordersResponse.json(),
            productsResponse.json()
        ]);

        displayData("users", users, "name");
        displayData("orders", orders, "item");
        displayData("products", products, "name");

    } catch (error) {
        document.getElementById("warning").textContent =
            "Warning: Unable to load one or more dashboard APIs.";
    }
}

function displayData(containerId, data, property) {
    let container = document.getElementById(containerId);
    container.innerHTML = "";

    data.forEach(function (item) {
        let paragraph = document.createElement("p");
        paragraph.textContent = item[property];
        container.appendChild(paragraph);
    });
}

loadDashboard();
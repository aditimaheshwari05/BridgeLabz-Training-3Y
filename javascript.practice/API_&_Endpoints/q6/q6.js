let form = document.getElementById("registrationForm");
let message = document.getElementById("message");

form.addEventListener("submit", async function (event) {
    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim().toLowerCase();
    let password = document.getElementById("password").value;

    message.textContent = "Checking email...";

    try {
        let response = await axios.get(
            "http://localhost:3006/users",
            {
                params: {
                    email: email
                }
            }
        );

        let existingUser = response.data.find(function (user) {
            return user.email.toLowerCase() === email;
        });

        if (existingUser) {
            message.textContent = "Email already registered!";
            return;
        }

        await axios.post("http://localhost:3006/users", {
            name: name,
            email: email,
            password: password
        });

        message.textContent = "Registration successful!";

        form.reset();

    } catch (error) {
        message.textContent = "Registration failed. Please try again.";
    }
});
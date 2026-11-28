
$(document).ready(function () {

    let hour = new Date().getHours();

    let greeting;

    if (hour < 12) {
        greeting = "Good Morning!";
    } else if (hour < 17) {
        greeting = "Good Afternoon!";
    } else {
        greeting = "Good Evening!";
    }

    $("#greeting").text(greeting);

    $("#greeting").click(function () {
        alert("Welcome! Have a wonderful day!");
    });

    $("#changeGreeting").click(function () {
        let quotes = [
            "Believe in yourself!",
            "Never give up on your dreams!",
            "Success starts with hard work!",
            "Every day is a new opportunity!",
            "Keep learning and keep growing!"
        ];

        let randomQuote = quotes[Math.floor(Math.random() * quotes.length)];

        $("#greeting").text(randomQuote);
    });

    $("#toggleMessage").click(function () {
        $("#welcomeMessage").toggle();
    });

});

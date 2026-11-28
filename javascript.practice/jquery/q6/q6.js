
$(document).ready(function () {

    let subscribed = false;

    function topicClick() {
        if (subscribed) {
            $("#message").text("You are subscribed to: " + $(this).contents().first().text());
        } else {
            $("#message").text("Please subscribe first!");
        }
    }

    function attachEvents() {
        $(".topic").off("click", topicClick);
        $(".topic").on("click", topicClick);
    }

    attachEvents();

    $("#subscribe").click(function () {
        subscribed = true;
        $("#message").text("Successfully subscribed! Notifications enabled.");
    });

    $("#unsubscribe").click(function () {
        subscribed = false;
        $("#message").text("Unsubscribed! Notifications disabled.");
    });

    $("#addTopic").click(function () {
        let topic = $("#newTopic").val().trim();

        if (topic !== "") {
            let newElement = $("<div class='topic'></div>").text(topic);

            newElement.append(" <button class='remove'>Remove</button>");

            $("#topics").append(newElement);

            attachEvents();

            $("#newTopic").val("");

            $("#message").text("New topic added successfully!");
        }
    });

    $("#topics").on("click", ".remove", function (event) {
        event.stopPropagation();

        let topic = $(this).parent();

        topic.off("click", topicClick);
        topic.remove();

        $("#message").text("Topic removed successfully!");
    });

});


$(document).ready(function () {

    $("#search").keyup(function () {
        let searchText = $(this).val().toLowerCase();
        let count = 0;

        $(".course").each(function () {
            let courseName = $(this).text();

            $(this).html(courseName);

            if (courseName.toLowerCase().includes(searchText)) {
                $(this).show();
                count++;

                if (searchText !== "") {
                    let index = courseName.toLowerCase().indexOf(searchText);
                    let matchedText = courseName.substring(
                        index,
                        index + searchText.length
                    );

                    let highlighted = courseName.replace(
                        new RegExp(searchText.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i"),
                        "<span class='match'>" + matchedText + "</span>"
                    );

                    $(this).html(highlighted);
                }
            } else {
                $(this).hide();
            }
        });

        $("#count").text("Matching Courses: " + count);
    });

    $("#clear").click(function () {
        $("#search").val("");
        $(".course").show().each(function () {
            $(this).text($(this).text());
        });

        $("#count").text("Total Courses: " + $(".course").length);
    });

});

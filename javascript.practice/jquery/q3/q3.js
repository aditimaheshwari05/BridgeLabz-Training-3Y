
$(document).ready(function () {

    $(".question").click(function () {
        $(this).next(".answer").slideToggle();
    });

    $(".question").hover(
        function () {
            $(this).css("color", "blue");
        },
        function () {
            $(this).css("color", "black");
        }
    );

    $(".question").dblclick(function () {
        $(".answer").slideUp();
    });

    $(".answer input").focus(function () {
        $(this).closest(".answer").prev(".question")
            .css("background-color", "lightblue");
    });

    $(".answer input").blur(function () {
        $(this).closest(".answer").prev(".question")
            .css("background-color", "#eeeeee");
    });

});

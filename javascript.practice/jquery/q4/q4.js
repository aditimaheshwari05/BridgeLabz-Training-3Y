
$(document).ready(function () {

    $("#hide").click(function () {
        $(".banner:first").hide();
    });

    $("#show").click(function () {
        $(".banner").show();
    });

    $("#slideUp").click(function () {
        $(".banner").slideUp();
    });

    $("#slideDown").click(function () {
        $(".banner").slideDown();
    });

    $("#fadeIn").click(function () {
        $(".banner").fadeIn();
    });

    $("#fadeOut").click(function () {
        $(".banner").fadeOut();
    });

    let current = 0;

    function rotateBanner() {
        $(".banner").stop(true, true).fadeOut();

        current = (current + 1) % $(".banner").length;

        $(".banner").eq(current).fadeIn();
    }

    $(".banner").hide();
    $(".banner:first").show();

    setInterval(rotateBanner, 5000);

});

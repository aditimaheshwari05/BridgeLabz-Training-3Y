
$(document).ready(function () {

    $(".product").click(function () {
        if (!$(this).hasClass("highlight")) {
            $(".product").removeClass("highlight");
            $(this).addClass("highlight");
        }
    });

    $(".product").hover(
        function () {
            $(this).find(".details").show();
        },
        function () {
            $(this).find(".details").hide();
        }
    );

    $(".favorite").click(function (event) {
        event.stopPropagation();
        $(this).toggleClass("selected");
    });

    $(".product").click(function () {
        if ($(this).data("stock") === "no") {
            alert("Sorry! This product is out of stock.");
        }
    });

});

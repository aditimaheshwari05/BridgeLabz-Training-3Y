
var jq2 = jQuery.noConflict(true);
var jq1 = jQuery;

jq1(document).ready(function () {

    let slides = [
        "Welcome to Dashboard",
        "Latest Updates",
        "Explore Our Services",
        "Manage Your Account",
        "Thank You for Visiting"
    ];

    let index = 0;

    setInterval(function () {
        index = (index + 1) % slides.length;

        jq1("#slide").fadeOut(300, function () {
            jq1(this).text(slides[index]).fadeIn(300);
        });

    }, 3000);

    jq1("#highlightWidget").click(function () {
        jq1(".widget").removeClass("active");
        jq1("#carousel").addClass("active");
    });

});

jq2(document).ready(function () {

    jq2("#showModal").click(function () {
        jq2("#modal").fadeIn();
    });

    jq2("#closeModal").click(function () {
        jq2("#modal").fadeOut();
    });

    jq2(".widget").hover(
        function () {
            let info = jq2(this).attr("data-info");

            jq2(this).append(
                "<span class='tooltip'>" + info + "</span>"
            );
        },
        function () {
            jq2(this).find(".tooltip").remove();
        }
    );

});

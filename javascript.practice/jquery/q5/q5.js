
$(document).ready(function () {

    $(".manager").click(function () {
        let managerName = $(this).text().split(" - ")[0];

        $(".employee").removeClass("highlight");

        $('.employee[data-manager="' + managerName + '"]')
            .addClass("highlight");
    });

    $(".employee").hover(
        function () {
            $(this).children(".contact").show();
        },
        function () {
            $(this).children(".contact").hide();
        }
    );

    $(".departmentName").click(function () {
        $(this).parent().children(".employee")
            .toggleClass("selected");
    });

    $("#random").click(function () {
        let employees = $(".employee");
        let randomIndex = Math.floor(Math.random() * employees.length);
        let selectedEmployee = employees.eq(randomIndex);

        $(".employee").removeClass("highlight");

        selectedEmployee.siblings(".employee").addClass("highlight");
    });

    $("#collapse").click(function () {
        $("#team").parent().find(".department").hide();
    });

    $("#expand").click(function () {
        $("#team").parent().find(".department").show();
    });

});


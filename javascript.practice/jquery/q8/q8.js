
$(document).ready(function () {

    let postCount = 5;

    $("#addPost").click(function () {
        postCount++;

        let post = $("<article class='post'></article>");

        post.html(
            "<h2>New Blog Post " + postCount + "</h2>" +
            "<p>This is a newly added blog post.</p>"
        );

        $("#posts").append(post);
    });

    $("#featuredPost").click(function () {
        let post = $("<article class='post'></article>");

        post.html(
            "<h2>Featured Post</h2>" +
            "<p>This is our featured blog post.</p>"
        );

        $("#posts").prepend(post);
    });

    $("#removePost").click(function () {
        $("#posts .post:last").remove();
    });

    $("#posts").on("click", ".post", function () {
        if ($(this).find(".tag").length === 0) {
            $(this).before("<span class='tag'>New</span>");
            $(this).after("<span class='tag'>Published</span>");
        }
    });

    $("#highlight").click(function () {
        $(".post").each(function () {
            let content = $(this).text();

            if (/javascript|python|jquery/i.test(content)) {
                $(this).addClass("highlight");
            }
        });
    });

});

$(document).ready(function () {
    $("#search").on("input", function () {
        let searchValue = $(this).val().trim();

        if (searchValue === "") {
            $("#products").html("");
            $("#loading").text("");
            return;
        }

        $("#loading").text("Loading...");

        $.ajax({
            url: "http://localhost:3001/products",
            method: "GET",
            data: { q: searchValue },

            success: function (products) {
                $("#loading").text("");
                $("#products").empty();

                if (products.length === 0) {
                    $("#products").html("<p>No products found.</p>");
                    return;
                }

                products.forEach(function (product) {
                    $("#products").append(`
                        <div class="product">
                            <img src="${product.image}" alt="${product.name}">
                            <h3>${product.name}</h3>
                            <p>Price: ₹${product.price}</p>
                        </div>
                    `);
                });
            },

            error: function () {
                $("#loading").text("Unable to load products.");
            }
        });
    });
});
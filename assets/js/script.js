$(document).ready(function () {

  let cart = [];

  $(".btn-comprar").on("click", function (e) {
    e.preventDefault();

    const producto = $(this).data("producto");
    cart.push(producto);

    // actualizar contador
    $("#cart-count").text(cart.length);

    // actualizar carrito
    let html = "<ul>";
    cart.forEach(item => {
      html += `<li>${item}</li>`;
    });
    html += "</ul>";

    $(".offcanvas-body").html(html);

    // feedback visual
    $(this).text("Agregado ✓").addClass("disabled");
  });

});

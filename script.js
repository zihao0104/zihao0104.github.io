// Shows or hides an abstract when its "abstract" button is clicked.
document.querySelectorAll(".abstract-toggle").forEach(function (button) {
  button.addEventListener("click", function () {
    var abstract = document.getElementById(button.getAttribute("aria-controls"));
    var open = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!open));
    abstract.hidden = open;
    button.textContent = open ? "+ Abstract" : "− Abstract";
  });
});

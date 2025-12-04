let form = document.getElementById("form");
form.addEventListener("submit", function(event) {
    event.preventDefault();
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;
    alert("finish form");

    if (name&&email&&message) {
        alert("Form Submitted");
    } else {
        alert("All boxes must be filled");
    }
});

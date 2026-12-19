

function showMessage() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;

    if (name === "" || email === "") {
        alert("Please fill in your Name and Email.");
    }
    else {
        alert("Thank you, " + name + "! Your message has been received.");
    }
}


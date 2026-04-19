function login() {
    const user = document.getElementById("username").value;
    const pass = document.getElementById("password").value;

    // Simple validation
    if (user === "admin" && pass === "1234") {
        // Redirect to quiz page
        window.location.href = "index.html";
    } else {
        document.getElementById("error").innerText = "Invalid Credentials!";
    }
}
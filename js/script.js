function validateForm() {
    let name = document.getElementById("fname").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;
    let message = document.getElementById("message").value;

    if (name === "" || email === "" || phone === "" || message === "") {
        alert("All fields must be filled!");
        return;
    }

    // Simple Email Validation
    if (!email.includes("@")) {
        alert("Please enter a valid email!");
        return;
    }

    // Show result
    document.getElementById("result").innerHTML = `
        <h3>Form Submitted Successfully ✅</h3>
        <table border="1" cellpadding="8">
            <tr><th>Name</th><td>${name}</td></tr>
            <tr><th>Email</th><td>${email}</td></tr>
            <tr><th>Phone</th><td>${phone}</td></tr>
            <tr><th>Message</th><td>${message}</td></tr>
        </table>
    `;
}

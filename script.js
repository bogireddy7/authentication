const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");
const message = document.getElementById("message");

function showLogin() {
    loginForm.style.display = "flex";
    signupForm.style.display = "none";
    document.getElementById("loginTab").classList.add("active");
    document.getElementById("signupTab").classList.remove("active");
    message.innerText = "";
}

function showSignup() {
    signupForm.style.display = "flex";
    loginForm.style.display = "none";
    document.getElementById("signupTab").classList.add("active");
    document.getElementById("loginTab").classList.remove("active");
    message.innerText = "";
}

function signupUser(e) {
    e.preventDefault();

    const name = document.getElementById("signupName").value;
    const email = document.getElementById("signupEmail").value;
    const password = document.getElementById("signupPassword").value;

    const user = { name, email, password };

    localStorage.setItem("user", JSON.stringify(user));

    message.style.color = "green";
    message.innerText = "Account created successfully!";
    signupForm.reset();
}

function loginUser(e) {
    e.preventDefault();

    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;

    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (storedUser && storedUser.email === email && storedUser.password === password) {
        message.style.color = "green";
        message.innerText = "Login successful!";
    } else {
        message.style.color = "red";
        message.innerText = "Invalid email or password!";
    }

    loginForm.reset();
}

showLogin();

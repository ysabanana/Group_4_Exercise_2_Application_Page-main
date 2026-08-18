const correctUser = "Group4";
const correctPass = "101010";

function login() {
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;
    let errorMsg = document.getElementById("errorMsg");

    if (username === correctUser && password === correctPass) {
        document.getElementById("loginBox").style.display = "none";
        document.getElementById("welcomeBox").style.display = "block";
        errorMsg.textContent = "";
    } else {
        errorMsg.textContent = "Invalid username or password";
    }
}

function logout() {
    document.getElementById("welcomeBox").style.display = "none";
    document.getElementById("loginBox").style.display = "block";
    
    document.getElementById("username").value = "";
    document.getElementById("password").value = "";
    document.getElementById("errorMsg").textContent = "";
}

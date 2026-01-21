const upperChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowerChars = "abcdefghijklmnopqrstuvwxyz";
const numberChars = "0123456789";
const symbolChars = "!@#$%^&*()_+{}[]<>?";

function generatePassword() {
    const length = document.getElementById("length").value;
    let chars = "";
    let password = "";

    if (document.getElementById("upper").checked) chars += upperChars;
    if (document.getElementById("lower").checked) chars += lowerChars;
    if (document.getElementById("number").checked) chars += numberChars;
    if (document.getElementById("symbol").checked) chars += symbolChars;

    if (chars === "") {
        alert("Select at least one option");
        return;
    }

    for (let i = 0; i < length; i++) {
        password += chars.charAt(Math.floor(Math.random() * chars.length));
    }

    document.getElementById("result").value = password;
}

function copyPassword() {
    const passwordField = document.getElementById("result");
    passwordField.select();
    document.execCommand("copy");
    alert("Password copied!");
}

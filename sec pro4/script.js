
function handleLogin(event) {
    event.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if (username === "bavisharmi" && password === "bavi@123") {
        document.getElementById("loginPage").style.display = "none";
        document.getElementById("studentInfoPage").style.display = "block";
    } else {
        alert("Invalid username or password");
    }
}

function calculateResult() {
    const secLabMarks = parseInt(document.getElementById("marksSecLab").value) || 0;
    const dsaLabMarks = parseInt(document.getElementById("marksDsaLab").value) || 0;
    const iotMarks = parseInt(document.getElementById("marksIot").value) || 0;
    const webAppMarks = parseInt(document.getElementById("marksWebApp").value) || 0;
    const dsaMarks = parseInt(document.getElementById("marksDsa").value) || 0;

    const totalMarks = secLabMarks + dsaLabMarks + iotMarks + webAppMarks + dsaMarks;
    const maxMarks = 500;
    const percentage = (totalMarks / maxMarks) * 100;

    let result = `Total Marks: ${totalMarks} / ${maxMarks}<br>Percentage: ${percentage.toFixed(2)}%<br>`;

    if (percentage >= 50) {
        result += "Result: Pass";
    } else {
        result += "Result: Fail";
    }

    document.getElementById("resultText").innerHTML = result;
}

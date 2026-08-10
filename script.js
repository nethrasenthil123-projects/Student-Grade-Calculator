function calculateGrade() {

    let name = document.getElementById("studentName").value;

    let python = Number(document.getElementById("python").value);
    let dbms = Number(document.getElementById("dbms").value);
    let ds = Number(document.getElementById("ds").value);
    let cn = Number(document.getElementById("cn").value);
    let os = Number(document.getElementById("os").value);

    let total = python + dbms + ds + cn + os;

    let percentage = total / 5;

    let grade;

    if (percentage >= 90) {
        grade = "A+";
    }
    else if (percentage >= 80) {
        grade = "A";
    }
    else if (percentage >= 70) {
        grade = "B";
    }
    else if (percentage >= 60) {
        grade = "C";
    }
    else if (percentage >= 50) {
        grade = "D";
    }
    else {
        grade = "F";
    }

    let result = document.getElementById("result");

    result.innerHTML =
        "<h2>Result</h2>" +
        "<p><b>Student:</b> " + name + "</p>" +
        "<p><b>Total Marks:</b> " + total + " / 500</p>" +
        "<p><b>Percentage:</b> " + percentage + "%</p>" +
        "<p><b>Grade:</b> " + grade + "</p>";
}
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>It's over 9000</title>
    <link rel="stylesheet" href="calc.css">
</head>
<body>
    <form id="calc-form">
        <input type="text" id="left">
        <select id="op">
            <option value="+">+</option>
            <option value="-">-</option>
            <option value="*">*</option>
            <option value="/">/</option>
            <option value="%">%</option>
        </select>
        <input type="text" id="right">
        <input type="submit" value="Try me!">
    </form>
    <script src="calc.js"></script>
</body>
</html>
body {
    font-family: Arial, sans-serif;
    margin: 20px;
}

input, select {
    padding: 5px;
    margin: 2px;
}
var form = document.getElementById("calc-form");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    var leftStr = document.getElementById("left").value.trim();
    var rightStr = document.getElementById("right").value.trim();
    var op = document.getElementById("op").value;

    var isInt = /^[0-9]+$/;
    if (!isInt.test(leftStr) || !isInt.test(rightStr)) {
        alert("Error :(");
        return;
    }

    var a = parseInt(leftStr, 10);
    var b = parseInt(rightStr, 10);
    var result;

    if ((op === "/" || op === "%") && b === 0) {
        alert("It's over 9000!");
        return;
    }

    switch (op) {
        case "+": result = a + b; break;
        case "-": result = a - b; break;
        case "*": result = a * b; break;
        case "/": result = a / b; break;
        case "%": result = a % b; break;
    }

    alert(result);
    console.log(result);
});

setInterval(function () {
    alert("Please, use me...");
}, 30000);

<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Change background</title>
    <link rel="stylesheet" href="background.css">
</head>
<body>
    <button id="btn">Click me!</button>
    <script src="background.js"></script>
</body>
</html>
body {
    margin: 0;
    padding: 10px;
    min-height: 100vh;
    background-color: white;
}
var btn = document.getElementById("btn");

btn.addEventListener("click", function () {
    var r = Math.floor(Math.random() * 256);
    var g = Math.floor(Math.random() * 256);
    var b = Math.floor(Math.random() * 256);
    document.body.style.backgroundColor = "rgb(" + r + "," + g + "," + b + ")";
});

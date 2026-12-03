<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Explode this balloon</title>
    <link rel="stylesheet" href="balloon.css">
</head>
<body>
    <div id="balloon"></div>
    <script src="balloon.js"></script>
</body>
</html>
#balloon {
    width: 200px;
    height: 200px;
    background-color: red;
    border-radius: 50%;
}
var balloon = document.getElementById("balloon");
var colors = ["red", "green", "blue"];
var colorIndex = 0;
var size = 200;

function render() {
    balloon.style.width = size + "px";
    balloon.style.height = size + "px";
    balloon.style.backgroundColor = colors[colorIndex];
}

balloon.addEventListener("click", function () {
    size += 10;
    colorIndex = (colorIndex + 1) % 3;
    if (size > 420) {
        size = 200;
        colorIndex = 0;
    }
    render();
});

balloon.addEventListener("mouseleave", function () {
    if (size > 200) {
        size -= 5;
        if (size < 200) size = 200;
    }
    colorIndex = (colorIndex + 2) % 3;
    render();
});

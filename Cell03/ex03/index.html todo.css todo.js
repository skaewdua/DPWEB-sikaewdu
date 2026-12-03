<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>To do or not to do</title>
    <link rel="stylesheet" href="todo.css">
</head>
<body>
    <button id="new">New</button>
    <div id="ft_list"></div>
    <script src="todo.js"></script>
</body>
</html>
body {
    font-family: Arial, sans-serif;
    margin: 20px;
}

#ft_list div {
    padding: 8px;
    margin: 4px 0;
    border: 1px solid #999;
    background-color: #f2f2f2;
    cursor: pointer;
}

#ft_list div:hover {
    background-color: #ddd;
}
var list = document.getElementById("ft_list");
var newBtn = document.getElementById("new");

function saveTodos() {
    var items = [];
    var divs = list.children;
    for (var i = 0; i < divs.length; i++) {
        items.push(divs[i].textContent);
    }
    var value = encodeURIComponent(JSON.stringify(items));
    document.cookie = "todos=" + value + "; max-age=31536000; path=/";
}

function loadTodos() {
    var cookies = document.cookie.split("; ");
    for (var i = 0; i < cookies.length; i++) {
        var pair = cookies[i].split("=");
        if (pair[0] === "todos") {
            try {
                var items = JSON.parse(decodeURIComponent(pair[1]));
                // วนจากท้ายไปหน้า เพื่อคงลำดับเดิม (อันใหม่อยู่บนสุด)
                for (var j = items.length - 1; j >= 0; j--) {
                    addTodo(items[j], false);
                }
            } catch (e) {}
        }
    }
}

function addTodo(text, save) {
    var div = document.createElement("div");
    div.textContent = text;
    div.addEventListener("click", function () {
        if (confirm("Do you want to remove this to-do?")) {
            list.removeChild(div);
            saveTodos();
        }
    });
    list.insertBefore(div, list.firstChild);
    if (save) saveTodos();
}

newBtn.addEventListener("click", function () {
    var text = prompt("New TO DO:");
    if (text !== null && text.trim() !== "") {
        addTodo(text.trim(), true);
    }
});

loadTodos();

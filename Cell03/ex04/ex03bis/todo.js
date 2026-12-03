$(document).ready(function() {
    function saveCookies() {
        const todos = [];
        $('#ft_list').children('div').each(function() {
            todos.push($(this).text());
        });
        const d = new Date();
        d.setTime(d.getTime() + (7 * 24 * 60 * 60 * 1000)); 
        document.cookie = "todos=" + encodeURIComponent(JSON.stringify(todos)) + ";expires=" + d.toUTCString() + ";path=/";
    }

    function addTodoElement(text) {
        const $item = $('<div></div>').text(text);
        $item.click(function() {
            if (confirm("Do you want to remove this TO DO?")) {
                $(this).remove();
                saveCookies();
            }
        });
        $('#ft_list').prepend($item);
    }

    function loadCookies() {
        const cookies = document.cookie.split(';');
        for (let i = 0; i < cookies.length; i++) {
            let c = cookies[i].trim();
            if (c.indexOf("todos=") === 0) {
                try {
                    const todos = JSON.parse(decodeURIComponent(c.substring(6)));
                    for (let j = todos.length - 1; j >= 0; j--) {
                        addTodoElement(todos[j]);
                    }
                } catch (e) {
                    console.error("Failed to parse cookies", e);
                }
            }
        }
    }

    loadCookies();

    $('#new-btn').click(function() {
        const task = prompt("Enter a new TO DO:");
        if (task !== null && task.trim() !== "") {
            addTodoElement(task.trim());
            saveCookies();
        }
    });
});

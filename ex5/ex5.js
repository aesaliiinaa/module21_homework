const button = document.getElementById('getTasks');
const input = document.getElementById('userId');
const resultDiv = document.getElementById('result');

button.addEventListener('click', async () => {
    const userId = input.value;
    if (!userId) {
        resultDiv.innerHTML = '<div class="error">Введите ID пользователя</div>';
        return;
    }
    resultDiv.innerHTML = '<div class="loading">Загрузка...</div>';
    
    try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}/todos`);
        const todos = await response.json();
        if (todos.length === 0) {
            resultDiv.innerHTML = '<div class="error">Пользователь с указанным id не найден</div>';
            return;
        }
        let html = '<ul>';
        for (let i = 0; i < todos.length; i++) {
            const todo = todos[i];
            
            if (todo.completed) {
                html += `<li class="completed">${todo.title}</li>`;
            } else {
                html += `<li>${todo.title}</li>`;
            }
        }
        html += '</ul>';
        resultDiv.innerHTML = html;
        
    } catch (error) {
        resultDiv.innerHTML = '<div class="error">Ошибка подключения к серверу</div>';
    }
});
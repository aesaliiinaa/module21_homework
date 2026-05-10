function formatDate(date) {
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    
    return `${day}.${month}.${year} в ${hours}:${minutes}`;
}

const userName = localStorage.getItem('userName');
const lastVisit = localStorage.getItem('lastVisit');

if (!userName || !lastVisit) {
    const name = prompt('Добро пожаловать! Назовите, пожалуйста, ваше имя');
    
    if (name && name.trim() !== '') {
        const currentDate = new Date();
        const formattedDate = formatDate(currentDate);
        localStorage.setItem('userName', name.trim());
        localStorage.setItem('lastVisit', currentDate.toString());
        localStorage.setItem('lastVisitFormatted', formattedDate);
        alert(`Приятно познакомиться, ${name.trim()}!`);
    } else if (name === '') {
        alert('Имя не может быть пустым. Обновите страницу и попробуйте снова.');
    }
} else {
    const storedName = userName;
    const lastVisitDate = new Date(lastVisit);
    const formattedLastVisit = formatDate(lastVisitDate);
    
    alert(`Добрый день, ${storedName}! Давно не виделись. В последний раз вы были у нас ${formattedLastVisit}`);
    
    const currentDate = new Date();
    const formattedCurrentDate = formatDate(currentDate);
    
    localStorage.setItem('lastVisit', currentDate.toISOString());
    localStorage.setItem('lastVisitFormatted', formattedCurrentDate);
}
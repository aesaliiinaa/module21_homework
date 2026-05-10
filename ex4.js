const myPromise = new Promise((resolve, reject) => {
    setTimeout(() => {
        const randomNum = Math.floor(Math.random() * 100) + 1;
        if (randomNum % 2 === 0) {
            resolve(randomNum);
        } else {
            reject(randomNum)
        }
    }, 3000);
});

myPromise
    .then(num => {
        console.log(`Завершено успешно. Сгенерированное число — ${num}`)
    })
    .catch(num => {
        console.log(`Завершено с ошибкой. Сгенерированное число — ${num}`)
    })
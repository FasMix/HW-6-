let value = prompt("Введите число:");

if (value === "") {
    console.log("Вы ничего не ввели.");
} else if (isNaN(value)) {
    console.log("Вы ввели не число.");
} else {
let number = Number(value);

// Чётное или нечётное
if (number % 2 === 0) {
    console.log("Число чётное.");
} else {
    console.log("Число нечётное.");
}

// Положительное, отрицательное или ноль
if (number > 0) {
    console.log("Число положительное.");
} else if (number < 0) {
    console.log("Число отрицательное.");
} else {
    console.log("Это ноль.");
}
}
// const user = {
//   id: 1,
//   name: 'Айнура',
//   age: 22,
//   city: 'Bishkek',
//   skills: ['JS', 'HTML', 'CSS'],
// };

// const numbers = [10, 20, 30, 40, 50];

// // --- 1. Деструктуризация объекта + Значения по умолчанию ---
// // Переименовываем name в username и задаем isAdmin = false по умолчанию
// const { name: username, age, city, skills, isAdmin = false } = user;

// console.log('--- Деструктуризация объекта ---');
// console.log(username); // 'Айнура'
// console.log(age);      // 22
// console.log(city);     // 'Bishkek'
// console.log(skills);   // ['JS', 'HTML', 'CSS']
// console.log(isAdmin);  // false

// // --- 2. Остаточные свойства (rest) в объекте ---
// const { name, ...restUser } = user;

// console.log('\n--- Rest в объекте ---');
// console.log(name);     // 'Айнура'
// console.log(restUser); // { id: 1, age: 22, city: 'Bishkek', skills: ['JS', 'HTML', 'CSS'] }
// // В restUser осталось всё, кроме свойства name.

// // --- 3. Деструктуризация массива ---
// const [first, second, ...others] = numbers;

// console.log('\n--- Деструктуризация массива ---');
// console.log(first);  // 10
// console.log(second); // 20
// console.log(others); // [30, 40, 50]

// // --- 4. Оператор расширения (spread) ---
// const updatedUser = {
//   ...user,         // копируем всё из user
//   city: 'Osh',     // перезаписываем город
//   status: 'active' // добавляем новое поле
// };

// console.log('\n--- Updated User (Spread) ---');
// console.log(updatedUser);
// // { id: 1, name: 'Айнура', age: 22, city: 'Osh', skills: [...], status: 'active' }







// ==========================
// Задание 1
// ==========================

const user = {
  id: 1,
  name: 'Айнура',
  age: 22,
  city: 'Bishkek',
  skills: ['JS', 'HTML', 'CSS'],
};

const numbers = [10, 20, 30, 40, 50];


// 1. Деструктуризация объекта
const {
  name: username,
  age,
  city,
  skills
} = user;

console.log(username);
console.log(age);
console.log(city);
console.log(skills);


// 2. Значение по умолчанию
const { isAdmin = false } = user;

console.log(isAdmin);


// 3. Остаточные свойства (rest)
const { name, ...restUser } = user;

console.log(name);
console.log(restUser);


// 4. Деструктуризация массива
const [first, second, ...others] = numbers;

console.log(first);
console.log(second);
console.log(others);


// 5. Оператор spread
const updatedUser = {
  ...user,
  city: 'Osh',
  status: 'active'
};

console.log(updatedUser);


// ==========================
// Задание 2
// ==========================

// Часть A. Функция суммы с rest
function sumAll(...numbers) {
  let sum = 0;

  for (let num of numbers) {
    sum += num;
  }

  return sum;
}

console.log(sumAll(1, 2, 3)); // 6
console.log(sumAll(5, 10, 15, 20)); // 50


// Часть B. Объединение массивов со spread
const a = [1, 2, 3];
const b = [4, 5];
const c = [6, 7, 8];

const allNumbers = [...a, ...b, ...c];

console.log(allNumbers);


// Часть C. Деструктуризация в параметрах функции
const person = {
  name: 'Timur',
  age: 25,
  city: 'Bishkek',
};

function printUser({ name, age, city }) {
  console.log(`Имя: ${name}, Возраст: ${age}, Город: ${city}`);
}

printUser(person);


// Часть D. Обновление объекта через spread
function updateProduct(product, changes) {
  return {
    ...product,
    ...changes
  };
}

const product = {
  id: 1,
  title: 'iPhone',
  price: 500,
  currency: 'USD',
};

const changes = {
  price: 450,
  currency: 'EUR',
};

const updated = updateProduct(product, changes);

console.log(updated);
// { id: 1, title: 'iPhone', price: 450, currency: 'EUR' }
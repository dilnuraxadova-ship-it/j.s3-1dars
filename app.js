// 1. GetNamesByGrade (map, filter)

const students = [
  { name: "Quincy", percent: 96 },
  { name: "Jason", percent: 84 },
  { name: "Alexis", percent: 100 },
  { name: "Sam", percent: 65 },
  { name: "Katie", percent: 90 },
  { name: "Anna", percent: 75 },
];

const studentsWithGrade = students.map((student) => ({
  ...student,
  grade:
    student.percent >= 85
      ? 5
      : student.percent >= 70
        ? 4
        : student.percent >= 60
          ? 3
          : 2,
}));

function getNamesByGrade(students, grade) {
  return students
    .filter((student) => student.grade === grade)
    .map((student) => student.name);
}

console.log("1.", getNamesByGrade(studentsWithGrade, 5));

// 2. Massivdagi bir xil so'zlar soni (reduce)

const animals = [
  "dog",
  "chicken",
  "cat",
  "dog",
  "chicken",
  "chicken",
  "rabbit",
];

const animalCount = animals.reduce((acc, animal) => {
  acc[animal] = (acc[animal] || 0) + 1;
  return acc;
}, {});

console.log("2.", animalCount);

// 3. Massiv elementlari kvadratlari (map)

const numbers = [1, 2, 3, 4, 5];

const squares = numbers.map((num) => num ** 2);

console.log("3.", squares);

// 4. Musbat sonlar yig'indisi (filter, reduce)

const nums = [1, -4, 12, 0, -3, 29, -150];

const positiveSum = nums
  .filter((num) => num > 0)
  .reduce((sum, num) => sum + num, 0);

console.log("4.", positiveSum);

// 5. So'zlarning bosh harflari (split, map, join)

const fullName = "George Raymond Richard Martin";

const initials = fullName
  .split(" ")
  .map((word) => word[0])
  .join("");

console.log("5.", initials);

// 6. Eng yosh va eng qari yosh farqi (sort)

const people = [
  { name: "John", age: 13 },
  { name: "Mark", age: 56 },
  { name: "Rachel", age: 45 },
  { name: "Nate", age: 67 },
  { name: "Jeniffer", age: 65 },
];

const sortedPeople = [...people].sort((a, b) => a.age - b.age);

const ageDifference =
  sortedPeople[sortedPeople.length - 1].age - sortedPeople[0].age;

console.log("6.", ageDifference);

// 7. Juft va toq sonlarni ajratish (filter)

const numbers7 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

const evenNumbers = numbers7.filter((num) => num % 2 === 0);
const oddNumbers = numbers7.filter((num) => num % 2 !== 0);

console.log("7. Juft:", evenNumbers);
console.log("7. Toq:", oddNumbers);

// 8. Takrorlangan qiymatlarni o'chirish (reduce)

const numbers8 = [1, 2, 2, 3, 4, 4, 5, 5, 6];

const uniqueNumbers = numbers8.reduce((acc, num) => {
  if (!acc.includes(num)) {
    acc.push(num);
  }
  return acc;
}, []);

console.log("8.", uniqueNumbers);

// 9. Products massivini id, name, price, rating, discount bo'yicha sortlash

let products = [
  {
    id: 6,
    name: "Smartphone",
    price: 12000,
    rating: 4.5,
    discount: 20,
  },
  {
    id: 2,
    name: "Acer",
    price: 10000,
    rating: 4.3,
    discount: 10,
  },
  {
    id: 1,
    name: "Mac book",
    price: 17000,
    rating: 4.7,
    discount: 40,
  },
  {
    id: 4,
    name: "HP",
    price: 21000,
    rating: 4.1,
    discount: 30,
  },
  {
    id: 5,
    name: "Dell",
    price: 35000,
    rating: 4.9,
    discount: 30,
  },
];

console.log(
  "9. ID:",
  [...products].sort((a, b) => a.id - b.id),
);
console.log(
  "9. Name:",
  [...products].sort((a, b) => a.name.localeCompare(b.name)),
);
console.log(
  "9. Price:",
  [...products].sort((a, b) => a.price - b.price),
);
console.log(
  "9. Rating:",
  [...products].sort((a, b) => a.rating - b.rating),
);
console.log(
  "9. Discount:",
  [...products].sort((a, b) => a.discount - b.discount),
);

// 10. Rating bo'yicha eng kuchli product (sort)

const bestProduct = [...products].sort((a, b) => b.rating - a.rating)[0];

console.log("10.", bestProduct);

// 11. Narxi eng past product (sort)

const cheapestProduct = [...products].sort((a, b) => a.price - b.price)[0];

console.log("11.", cheapestProduct);

// 12. Barcha products narxlari yig'indisi (reduce)

const totalPrice = products.reduce((sum, product) => sum + product.price, 0);

console.log("12.", totalPrice);

// 13. Faqat product nomlari (map)

const productNames = products.map((product) => product.name);

console.log("13.", productNames);

// 14. ID si 5 bo'lgan product nomi (find)

const product5 = products.find((product) => product.id === 5);

console.log("14.", product5 ? product5.name : "Topilmadi");

// 15. ID si 4 bo'lgan productni o'chirish (filter)

products = products.filter((product) => product.id !== 4);

console.log("15.", products);

// 16. Satr faqat harflardan iboratligini tekshirish (split, every)

const text16 = "Abdulaziz";

const onlyLetters = text16.split("").every((char) => /^[a-zA-Z]$/.test(char));

console.log("16.", onlyLetters);

// 17. Truthy va Falsy elementlarni ajratish (filter)

const values = [false, 1, 10, "", null, "abdulaziz", 1.13, 0];

function getTruthyFalsy(arr) {
  return {
    truthy: arr.filter(Boolean),
    falsy: arr.filter((value) => !value),
  };
}

console.log("17.", getTruthyFalsy(values));

// 18. So'zlar uzunligini aniqlash (split, map)

const text18 = "Men Abdulaziz Programmerman";

const wordLengths = text18.split(" ").map((word) => word.length);

console.log("18.", wordLengths);

// 19. Satrda bo'sh joy borligini tekshirish (split, some)

const text19 = "Men Abdulaziz Programmerman";

const hasSpace = text19.split("").some((char) => char === " ");

console.log("19.", hasSpace);

// 20. Object kalit va qiymatlarini birlashtirish (entries, map, join)

const object = { a: 2, b: 5, c: 7 };

const entries = Object.entries(object).map(([key, value]) => key + value);

console.log("20.", entries);

// 21. Son raqamlari yig'indisi (rekursiv funksiya)

function digitSum(num) {
  num = Math.abs(num);

  if (num < 10) {
    return num;
  }

  return (num % 10) + digitSum(Math.floor(num / 10));
}

console.log("21.", digitSum(12345));

// 22. O'quvchilar foizlarining o'rtacha qiymati (reduce)

const pupils = [
  { name: "Elbek", protcent: 95 },
  { name: "Zafar", protcent: 78 },
  { name: "Aziz", protcent: 83 },
  { name: "Jasur", protcent: 88 },
  { name: "Bobur", protcent: 66 },
  { name: "Kamron", protcent: 75 },
];

const average =
  pupils.reduce((sum, pupil) => sum + pupil.protcent, 0) / pupils.length;

console.log("22.", average);

// 23. Grade property qo'shish (map)

const pupilsWithGrade = pupils.map((pupil) => ({
  ...pupil,
  grade:
    pupil.protcent >= 90
      ? 5
      : pupil.protcent >= 80
        ? 4
        : pupil.protcent >= 70
          ? 3
          : 2,
}));

console.log("23.", pupilsWithGrade);

// 24. IsPassed property qo'shish (map)

const pupilsWithPassed = pupils.map((pupil) => ({
  ...pupil,
  isPassed: pupil.protcent > 70,
}));

console.log("24.", pupilsWithPassed);

// 25. Imtihondan o'tgan va o'tmaganlar soni (reduce)

const examResult = pupils.reduce(
  (acc, pupil) => {
    if (pupil.protcent > 70) {
      acc.passed++;
    } else {
      acc.failed++;
    }

    return acc;
  },
  {
    passed: 0,
    failed: 0,
  },
);

console.log("25.", examResult);

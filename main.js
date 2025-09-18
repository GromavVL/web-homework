"use strict";

// Завдання 1
const firstRow = "Slow and steady wins the race";
const secondRow = "You can say that again";

const getRow = function (firstRow, secondRow) {
  const countA = (str) => (str.match(/a/g) || []).length;
  const firstCount = countA(firstRow);
  const secondCount = countA(secondRow);

  return firstCount >= secondCount ? firstRow : secondRow;
};

const result = getRow(firstRow, secondRow);
console.log("result :>> ", result);


console.log("Завдання 2");
// Завдання 2
function formattedPhone(phone) {
  let digits = phone.replace(/[^\d+]/g, "");

  if (digits[0] !== "+") {
    digits = "+" + digits;
  }

  let country = digits.slice(0, 3);
  let operator = digits.slice(3, 6);
  let part1 = digits.slice(6, 9);
  let part2 = digits.slice(9, 11);
  let part3 = digits.slice(11);

  return `${country} (${operator}) ${part1}-${part2}-${part3}`;
}

console.log(formattedPhone("+380664567890"));
console.log(formattedPhone("380664567890"));
console.log(formattedPhone("+80664567890"));
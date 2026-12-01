# Questions
## Array
- [Write a function to remove duplicates in an array, sort it in the descending order.](#QA1)
- [How to empty an array.](#QA2)
- [Remove duplicate values from an array (using filter, using Set Object).](#QA3)
- [Shuffle elements in an array.](#QA4)
- [Find average of an array.](#QA5)
- [Use javascript function to perform a quick sort.](#QA6)
- [Flatten the array using ES6 functions and find unique numbers.](#QA7)
```
Input: array1 = [[1, 2], [3, 4], [4, 6], [2, 5]];
Output: [1, 2, 3, 4, 5, 6]
```
- [Find longest common string from array of strings](#QA8)
```
Input: array1 = ["go","google","gosh"];
Output: "go"
```
- [Unique values only from 2 arrays](#QA9)
```
Input: array1 = [1,2,3,4]; array2 = [2,3,4,5];
Output: [1,5]
```
- [Find the first pair whose sum is 0](#QA10)
```
Input: array1 = [-5,-4,-3,-2,-1,0,1,2,3,4,5];
Output: 
```
- [Find fibonacci series](#QA11)
- [Find missing number in an array](#QA12)
- [Find unique numbers from 2 arrays and keep it in one array](#QA13)
- [Write a program that prints the numbers from 1 to 100. But for multiples of three, print "Fizz" instead of the number, and for the multiples of five, print "Buzz". For numbers which are multiples of both three and five, print "FizzBuzz"](#QA14)
- [Uppercase of each first letter of a words](#QA15)
- [Find the largest elements fro the 2 diensional array](#QA16)
- [Converting one dimensional array into n dimensional array using splice](#QA17)
- [Find only truthy values](#QA18)
- [Checking all letters of second words should present in first word, in the same order using include function](#QA19)
- [Reverse an array.](#QA20)
```
Input: arr[] = [4, 5, 1, 2, 6]
Output: arr[] = [6, 2, 1, 5, 4]
```
- [Find the maximum and minimum element in an array.](#QA21)
```
Input: arr[] = [4, 1, 6, 3]
Output: minElement = 1 maxElement = 6
```
- [Move all negative numbers to beginning and positive to end.](#QA22)
```
Input: arr[] = [-12, 11, -13, -5, 6, -7, 5, -3, -6]
Output: arr[] = [-12, -13, -5, -7, -3, -6, 11, 6, 5]
```
- [Sort an array of 0s, 1s and 2s.](#QA23)
```
Input: arr[] = [0, 2, 1, 2, 0]
Output: arr[] = [0, 0, 1, 2, 2]
```

## Strings
- [Given a string, reverse each word in the sentence. Example "emocleW ot aidnI". Return as "Welcome to India"](#QB1)
- [Given two strings, return true if they are anagrams of one another.](#QB2)
- [Find a maximum consecutive repeating char in a given string.](#QB3)
- [Remove duplicate characters from a string](#QB4)
```
Input: string = 'india is unique'
Output: 'indasuqe'
```
- [String reverse without reversing of individual words (using inbuilt function, not using inbuilt function)](#QB5)
```
Input: string = 'India is my country'
Output: 'aidnI si ym yrtnuoc'
```
- [Check anagram](#QB6)
```
Input: a = 'Army'; b = 'Mary
Output: true
```
- [Check palindrome (using inbuilt function, not using inbuilt function).](#QB7)
```
Input: string = 'anmna'
Output: true
```
- [Find the longest word from the string using for-of loop](#QB8)
```
Input: string = 'supriya is a masooooom good girl'
Output: 'masooooom'
```
- [Find vowels and its count in a given string](#QB9)
- [Find character occurance fro the string](#QB10)
- [Check ending of the string with given character/s (using inbuilt function, not using inbuilt function).](#QB11)
- [Remove duplicate characters of a string.](#QB12)

## Objects
- [Check if a given object is empty or not.](#QC1)
- [Reverse key-values of an Object](#QC2)
```
Input: 
{
    'John': '29',
    'Kay': '34',
    'Pearson': '46',
    'Menon': '64'
}
Output: 
{
    '29': 'John',
    '34': 'Kay',
    '46': 'Pearson',
    '64': 'Menon'
}
```

## Recursion
- [Write a function for factorial program.](#QD1)

## Binary Search

## JavaScript General
- [Output of the following.](#QE1)
```
console.log('one');
setTimeout(() => console.log('two'));
console.log('three');0
```

## Sorting
- [Write a function for mergeSort.](#QF1)
- [Write a function for bubbleSort.](#QF2)
- [Write a function for insertionSort.](#QF3)
- [Write a function for selectionSort.](#QF4)
- [Write a function for quickSort.](#QF5)

## Miscellaneous
- [Function to check if a string is a palindrome.](#QG1)
- [Function to check if number is prime.](#QG2)
- [Function to find factorial.](#QG3)
- [Function to convert decimal to hexadecimal.](#QG4)
- [Find the sum of the perimeters of a matrix.](#QG5)
- [Currying with example.](#QG6)
```
f(1)(2)(3); // 9
f(2)(2)(1); // 4
f(2, 2, 1); // 4
f(); // 0
```
- [Construct a Pyramid of numbers.](#QG7)
- [Reconstruct an Object (flatten nested child keys onto parent).](#QG8)

# Answers
#### QA1 
### ✍Write a function to remove duplicates in an array, sort it in the descending order.
```js
function removeDuplicates(arr) {
  let output = [];
  for (let i = 0; i < arr.length; i++) {
    if (output.indexOf(arr[i]) == -1) {
        output.push(arr[i]);
    }
  }
  return output;
}

const arr = [5, 2, 7, 5, 8, 4, 7, 2];

console.log(removeDuplicates(arr).sort((a, b) => b - a)); // [5, 2, 7, 8, 4]
```

**[⬆](#Questions)**
---
#### QA2
### ✍How to empty an array.
```js
const arr = [5, 2, 7, 5, 8, 4, 7, 3];

// arr = [];
// arr.length = 0;
arr.splice(0, arr.length);

console.log(arr) // []
```

**[⬆](#Questions)**
---
#### QA3
### ✍Remove duplicate values from an array (using filter, using Set Object).
```js
function removeDuplicatesWithFilter(arr) {
  let output = arr.filter((item, index) => {
    return arr.indexOf(item) === index;
  });

  return output;
}

function removeDuplicates(arr) {
  return [...new Set(arr)]
}

const arr = [5, 2, 7, 5, 8, 4, 7, 2];

console.log(removeDuplicatesWithFilter(arr)); // [5, 2, 7, 8, 4]
console.log(removeDuplicates(arr)); // [5, 2, 7, 8, 4]
```

**[⬆](#Questions)**
---
#### QA4
### ✍Shuffle elements in an array.
```js
function shuffleArray(arr) {
  // Durstenfeld shuffle algorithm
  for (let i = arr.length - 1; i > 0 ; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

const arr = [5, 2, 8, 4, 7];

console.log(shuffleArray(arr)); // [5, 8, 4, 2, 7]
console.log(shuffleArray(arr)); // [7, 5, 8, 4, 2]
console.log(shuffleArray(arr)); // [8, 4, 2, 7, 5]
console.log(shuffleArray(arr)); // [8, 2, 5, 7, 4]
```

**[⬆](#Questions)**
---
#### QA5
### ✍Find average of an array.
```js
const numbers = [1, 2, 3, 4, 5];

const getAverage = (array) => (array.reduce((total, current) => {
	return total + current;
}, 0)) / array.length;

console.log(getAverage(numbers)); // 3
```

**[⬆](#Questions)**
---
#### QA6
### ✍Use javascript function to perform a quick sort.
```js
function quickSort(arr) {
    if (arr.length <= 1) return arr;

    const newArr = arr.slice();
    let pivot = newArr[0];
    const left = [];
    const right = [];

    // start from index 1 as we're taking the first element as pivot
    for (let i = 1; i < newArr.length; i++) {
        newArr[i] < pivot ? left.push(newArr[i]) : right.push(newArr[i]);
    }

    return [...quickSort(left), pivot, ...quickSort(right)];
}

const numbers = [5, 3, 7, 6, 2, 9];
console.log(quickSort(numbers)); // [2, 3, 5, 6, 7, 9]
```

**[⬆](#Questions)**
---
#### QA7
### ✍Flatten the array using ES6 functions and find unique numbers.

**[⬆](#Questions)**
---
#### QA8
### ✍Find longest common string from array of strings

**[⬆](#Questions)**
---
#### QA9
### ✍Unique values only from 2 arrays

**[⬆](#Questions)**
---
#### QA10
### ✍Find the first pair whose sum is 0

**[⬆](#Questions)**
---
#### QA11
### ✍Find fibonacci series

**[⬆](#Questions)**
---
#### QA12
### ✍Find missing number in an array

**[⬆](#Questions)**
---
#### QA13
### ✍Find unique numbers from 2 arrays and keep it in one array

**[⬆](#Questions)**
---
#### QA14
### ✍Write a program that prints the numbers from 1 to 100. But for multiples of three, print "Fizz" instead of the number, and for the multiples of five, print "Buzz". For numbers which are multiples of both three and five, print "FizzBuzz"

**[⬆](#Questions)**
---
#### QA15
### ✍Uppercase of each first letter of a words

**[⬆](#Questions)**
---
#### QA16
### ✍Find the largest elements fro the 2 diensional array

**[⬆](#Questions)**
---
#### QA17
### ✍Converting one dimensional array into n dimensional array using splice

**[⬆](#Questions)**
---
#### QA18
### ✍Find only truthy values.

**[⬆](#Questions)**
---
#### QA19
### ✍Checking all letters of second words should present in first word, in the same order using include function.

**[⬆](#Questions)**
---
#### QB1
### ✍Given a string, reverse each word in the sentence. Example ""emocleW ot aidnI". Return as "Welcome to India".
```js
let str = "emocleW ot aidnI";

let arr = str.split(' ');

let result = arr.map((item) => {
	return item.split('').reverse().join('');
});

console.log(result.join(' ')); // "Welcome to India"
```

**[⬆](#Questions)**
---
#### QB2
### ✍Given two strings, return true if they are anagrams of one another. 
```js
let strA = "monk";
let strB = "kmon";

function checkString(str) {
	return str.replace(/[^\w]/g).toLowerCase().split('').sort().join();
}

function isAnagram(strA, strB) {
	return checkString(strA) === checkString(strB);
}

console.log(isAnagram(strA, strB)); // true
```

**[⬆](#Questions)**
---
#### QB3
### ✍Find a maximum consecutive repeating char in a given string.
```js
/* Find occurance of each letter */
let str = "emocleW ot aidnI";

let replacedStr = str.replaceAll(' ', '');

// Method 1 - Using for loop
/* const resultObj = {};
let char, count;

for(let i = 0; i < replacedStr.length; i++) {
  char = replacedStr.charAt(i);

  resultObj[char] = count ? count + 1 : 1; 
} */

// Method 2 - Using reduce()
let result = [...replacedStr].reduce((total, curr) => {
	total[curr] = total[curr] ? total[curr] + 1 : 1;
    return total;
}, {});

console.log(result);
// {
//   a: 1,
//   c: 1,
//   d: 1,
//   e: 2,
//   i: 1,
//   I: 1,
//   l: 1,
//   m: 1,
//   n: 1,
//   o: 2,
//   t: 1,
//   W: 1
// }
```
**[⬆](#Questions)**
---
#### QB4
### ✍Remove duplicate characters from a string

**[⬆](#Questions)**
---
#### QB5
### ✍String reverse without reversing of individual words (using inbuilt function, not using inbuilt function)

**[⬆](#Questions)**
---
#### QB6
### ✍Check anagram

**[⬆](#Questions)**
---
#### QB7
### ✍Check palindrome (using inbuilt function, not using inbuilt function).

**[⬆](#Questions)**
---
#### QB8
### ✍Find the longest word from the string using for-of loop

**[⬆](#Questions)**
---
#### QB9
### ✍Find vowels and its count in a given string

**[⬆](#Questions)**
---
#### QB10
### ✍Check ending of the string with given character/s (using inbuilt function, not using inbuilt function).

**[⬆](#Questions)**
---
#### QC1
### ✍Check if a given object is empty or not.

**[⬆](#Questions)**
---
#### QC2
### ✍Reverse key-values of an Object
```
Input: 
{
    'John': '29',
    'Kay': '34',
    'Pearson': '46',
    'Menon': '64'
}
Output: 
{
    '29': 'John',
    '34': 'Kay',
    '46': 'Pearson',
    '64': 'Menon'
}
```
```js
const inputObject = {
  John: '29',
  Kay: '34',
  Pearson: '46',
  Menon: '64',
};

function reverseObjectValues() {
  let result = {};

  Object.keys(inputObject).map((item) => {
    result[inputObject[item]] = item;
  });

  return result;
}

console.log(reverseObjectValues());
// {29: "John", 34: "Kay", 46: "Pearson", 64: "Menon"}
```

**[⬆](#Questions)**
---
#### QD1
### ✍Write a function for factorial program.
```js
let factorial = function(n) {
    if(n <= 0) {
        return 1;
    } else {
        return n * factorial(n-1);
    }
}
var result = factorial(6);
console.log(result);
```

**[⬆](#Questions)**
---
#### QE1
### ✍Output of the following.
```js
console.log('one');
setTimeout(() => console.log('two'));
console.log('three');0

// RESULT: 
// one
// three
// two
```
**[⬆](#Questions)**
---

---
#### QA20
### ✍Reverse an array.
```js
/**
 * @param {Array}
 * @return {Array}
 * Given an array (or string), the task is to reverse the array/string.
 * Input :  arr[] = [4, 5, 1, 2, 6]
 * Output : arr[] = [6, 2, 1, 5, 4]
 */

function reverseArray(array) {
  const resultArray = [];

  for (let i = array.length - 1; i >= 0; i--) {
    resultArray.push(array[i]);
  }

  return resultArray;
}

const array = [4, 5, 1, 2, 6];

console.log('Original Array: \n', array);
// Original Array: [4, 5, 1, 2, 6]

console.log('Reversed Array: \n', reverseArray(array));
// Reversed Array: [6, 2, 1, 5, 4]
```

**[⬆](#Questions)**
---
#### QA21
### ✍Find the maximum and minimum element in an array.
```js
/**
 * @param {Array}
 * @return {Number}
 * Given an array (or string), the task is to find maximum and minimum element in an array.
 * Input :  arr[] = [4, 1, 6, 3]
 * Output: minElement = 1 maxElement = 6
 */

function findMinMax(array) {
  let resultArray = array.slice();
  let minIndex = 0, maxIndex = 0;

  if (resultArray.length <= 1) {
    return {
      minElement: resultArray[minIndex],
      maxElement: resultArray[maxIndex]
    }
  }

  for (let i = 1; i < resultArray.length; i++) {
    if (resultArray[i] < resultArray[minIndex]) {
      minIndex = i;
    }
    if (resultArray[i] > resultArray[maxIndex]) {
      maxIndex = i;
    }
  }

  return {
    minElement: resultArray[minIndex],
    maxElement: resultArray[maxIndex]
  }
}

const array = [4, 1, 6, 3];

console.log('Original Array: \n', array);
// Original Array: [4, 1, 6, 3]

console.log(`Minimum and maximum element in the array are ${findMinMax(array).minElement} and ${findMinMax(array).maxElement}`);
// Minimum and maximum element in the array are 1 and 6
```

**[⬆](#Questions)**
---
#### QA22
### ✍Move all negative numbers to beginning and positive to end.
```js
/**
 * @param {Array}
 * @return {Array}
 * Move all negative numbers to beginning and positive to end in an array.
 * Input :  arr[] = [-12, 11, -13, -5, 6, -7, 5, -3, -6]
 * Output: arr[] = [-12, -13, -5, -7, -3, -6, 11, 6, 5]
 */

function moveNegative(array) {
  const resultArray = array.slice();
  const leftArr = [];
  const rightArr = [];

  for (const element of resultArray) {
    if (element < 0) {
      leftArr.push(element)
    } else {
      rightArr.push(element);
    }
  }

  return [...leftArr, ...rightArr];
}

const array = [-12, 11, -13, -5, 6, -7, 5, -3, -6];

console.log('Original Array: \n', array);
// Original Array: [-12, 11, -13, -5, 6, -7, 5, -3, -6]

console.log('Result Array: \n', moveNegative(array));
// Result Array: [-12, -13, -5, -7, -3, -6, 11, 6, 5]
```

**[⬆](#Questions)**
---
#### QA23
### ✍Sort an array of 0s, 1s and 2s.
```js
/**
 * @param {Array}
 * @return {Array}
 * Sort an array of 0s, 1s and 2s.
 * Input :  arr[] = [0, 2, 1, 2, 0]
 * Output: arr[] = [0, 0, 1, 2, 2]
 */

function sortArray(array) {
  const resultArray = array.slice();
  let low = 0, mid = 0, high = resultArray.length - 1;

  while (mid <= high) {
    switch(resultArray[mid]) {
      case 0:
        [resultArray[low], resultArray[mid]] = [resultArray[mid], resultArray[low]];
        mid++;
        break;
      case 1:
        mid++;
        break;
      case 2:
        [resultArray[mid], resultArray[high]] = [resultArray[high], resultArray[mid]];
        high--;
        break;
      default:
        break;
    }
  }

  return resultArray;
}

const array = [0, 2, 1, 2, 0];

console.log('Original Array: \n', array);
// Original Array: [0, 2, 1, 2, 0]

console.log('Result Array: \n', sortArray(array));
// Result Array: [0, 0, 1, 2, 2]
```

**[⬆](#Questions)**
---
#### QB12
### ✍Remove duplicate characters of a string.
```js
/**
 * @param {String}
 * @return {String}
 * function to remove duplicate characters of a string
 */

function removeDuplicateChars(str) {
  let res = new Array();

  for (let i = 0; i < str.length; i++) {
    if (res.indexOf(str[i]) < 0) {
      res = res + str[i];
    }
  }

  return res;
}

console.log(removeDuplicateChars("enterString")); // entrSig
```

**[⬆](#Questions)**
---
#### QF1
### ✍Write a function for mergeSort.
```js
/**
 * @param {Array}
 * @return {Array}
 * Write a function for mergeSort
 */

function mergeSort(array) {
  let resultArr = array.slice();

  if (resultArr.length <= 1) {
    return resultArr;
  }

  const middleIndex = Math.floor(resultArr.length / 2);
  const leftArr = resultArr.slice(0, middleIndex);
  const rightArr = resultArr.slice(middleIndex);

  return merge(mergeSort(leftArr), mergeSort(rightArr));
}

function merge(leftArr, rightArr) {
  const output = [];
  let leftIndex = 0;
  let rightIndex = 0;

  while (leftIndex < leftArr.length && rightIndex < rightArr.length) {
    const leftEl = leftArr[leftIndex];
    const rightEl = rightArr[rightIndex];

    if (leftEl < rightEl) {
      output.push(leftEl);
      leftIndex++;
    } else {
      output.push(rightEl);
      rightIndex++;
    }
  }

  return [
    ...output,
    ...leftArr.slice(leftIndex),
    ...rightArr.slice(rightIndex),
  ];
}

const array = [
  1, 4, 2, 8, 345, 123, 43, 32, 5643, 63, 123, 43, 2, 55, 1, 234, 92,
];

const resultArray = mergeSort(array);

console.log('Original Array: ', array);
console.log('Sorted Array: ', resultArray);
// [1, 1, 2, 2, 4, 8, 32, 43, 43, 55, 63, 92, 123, 123, 234, 345, 5643]
```

**[⬆](#Questions)**
---
#### QF2
### ✍Write a function for bubbleSort.
```js
/**
 * @param {Array}
 * @return {Array}
 * Write a function for bubbleSort
 */

function bubbleSort(array) {
  let resultArr = array.slice();

  if (resultArr.length <= 1) {
    return resultArr;
  }

  for (let i = 0; i < resultArr.length - 1; i++) {
    for (let j = 0; j < resultArr.length - 1 - i; j++) {
      if (resultArr[j] > resultArr[j + 1]) {
        [resultArr[j], resultArr[j + 1]] = [resultArr[j + 1], resultArr[j]];
      }
    }
  }

  return resultArr;
}

const array = [1, 4, 2, 8, 345, 123, 43, 32, 5643, 63, 123, 43, 2, 55, 1, 234, 92];

const resultArray = bubbleSort(array);

console.log('Original Array: ', array);
console.log('Sorted Array: ', resultArray);
// [1, 1, 2, 2, 4, 8, 32, 43, 43, 55, 63, 92, 123, 123, 234, 345, 5643]
```

**[⬆](#Questions)**
---
#### QF3
### ✍Write a function for insertionSort.
```js
/**
 * @param {Array}
 * @return {Array}
 * Write a function for insertionSort
 */

function insertionSort(array) {
  let resultArr = array.slice();

  if (resultArr.length <= 1) {
    return resultArr;
  }

  for (let i = 1; i < resultArr.length; i++) {
    for (let j = i; j > 0; j--) {
      if (resultArr[j] < resultArr[j - 1]) {
        [resultArr[j], resultArr[j - 1]] = [resultArr[j - 1], resultArr[j]];
      }
    }
  }

  return resultArr;
}

const array = [1, 4, 2, 8, 345, 123, 43, 32, 5643, 63, 123, 43, 2, 55, 1, 234, 92];

const resultArray = insertionSort(array);

console.log('Original Array: ', array);
console.log('Sorted Array: ', resultArray);
// [1, 1, 2, 2, 4, 8, 32, 43, 43, 55, 63, 92, 123, 123, 234, 345, 5643]
```

**[⬆](#Questions)**
---
#### QF4
### ✍Write a function for selectionSort.
```js
/**
 * @param {Array}
 * @return {Array}
 * Write a function for selectionSort
 */

function selectionSort(array) {
  let resultArr = array.slice();

  if (resultArr.length <= 1) {
    return resultArr;
  }

  for (let i = 0; i < resultArr.length - 1; i++) {
    let minIndex = i;
    for (let j = i + 1; j < resultArr.length; j++) {
      if (resultArr[j] < resultArr[minIndex]) {
        minIndex = j;
      }
    }
    [resultArr[i], resultArr[minIndex]] = [resultArr[minIndex], resultArr[i]];
  }

  return resultArr;
}

const array = [
  1, 4, 2, 8, 345, 123, 43, 32, 5643, 63, 123, 43, 2, 55, 1, 234, 92,
];

const resultArray = selectionSort(array);

console.log('Original Array: ', array);
console.log('Sorted Array: ', resultArray);
// [1, 1, 2, 2, 4, 8, 32, 43, 43, 55, 63, 92, 123, 123, 234, 345, 5643]
```

**[⬆](#Questions)**
---
#### QF5
### ✍Write a function for quickSort.
```js
/**
 * @param {Array}
 * @return {Array}
 * Write a function for quickSort
 */

function quickSort(array) {
  let resultArr = array.slice();

  if (resultArr.length <= 1) {
    return resultArr;
  }

  const leftArr = [],
    rightArr = [];
  let pivot = resultArr[resultArr.length - 1];

  for (const element of resultArr.slice(0, resultArr.length - 1)) {
    element < pivot ? leftArr.push(element) : rightArr.push(element);
  }

  return [...quickSort(leftArr), pivot, ...quickSort(rightArr)];
}

const array = [
  1, 4, 2, 8, 345, 123, 43, 32, 5643, 63, 123, 43, 2, 55, 1, 234, 92,
];

const resultArray = quickSort(array);

console.log('Original Array: ', array);
console.log('Sorted Array: ', resultArray);
// [1, 1, 2, 2, 4, 8, 32, 43, 43, 55, 63, 92, 123, 123, 234, 345, 5643]
```

**[⬆](#Questions)**
---
#### QG1
### ✍Function to check if a string is a palindrome.
```js
/**
 * @param {String}
 * @return {String}
 * function to check if a string is a palindrome
 */

function checkPalindrome(str) {
  /* remove special characters, spaces and make lowercase */
  var removeChar = str.replace(/[^A-Z0-9]/ig, "").toLowerCase();

  /* reverse removeChar for comparison */
  var checkPalindrome = removeChar.split('').reverse().join('');

  /* Check to see if myString is a Palindrome */
  if (removeChar === checkPalindrome) {
    console.log(`${str} is a Palindrome`);
  } else {
    console.log(`${str} is not a Palindrome`);
  }
}

checkPalindrome('"Oh who was it I saw, oh who?"'); // "Oh who was it I saw, oh who?" is a Palindrome
checkPalindrome('"Madam"'); // "Madam" is a Palindrome
checkPalindrome('"Star Wars"'); // "Star Wars" is not a Palindrome
checkPalindrome('"2,3,4,3,2"'); // "2,3,4,3,2" is a Palindrome
checkPalindrome('"7,10,7,8,9"'); // "7,10,7,8,9" is not a Palindrome
```

**[⬆](#Questions)**
---
#### QG2
### ✍Function to check if number is prime.
```js
/**
 * @param {Number}
 * @return {Boolean}
 * function to check if number is prime
 */

function findPrime(n) {
  if (n === 1) {
    return false;
  } else if (n === 2) {
    return true;
  } else {
    for (var x = 2; x < n; x++) {
      if (n % x === 0) {
        return false;
      }
    }
    return true;
  }
}

console.log(findPrime(37)); // true
```

**[⬆](#Questions)**
---
#### QG3
### ✍Function to find factorial.
```js
/**
 * @param {Number}
 * @return {Number}
 * function to find factorial
 */

function factorial(number) {
  if (number <= 1) {
    return 1;
  }
  return number * factorial(number - 1);
}

console.log(factorial(5)); // 120
```

**[⬆](#Questions)**
---
#### QG4
### ✍Function to convert decimal to hexadecimal.
```js
/**
 * @param {Number}
 * @return {Number}
 * function to convert decimal to hexadecimal
 */

function convertDecToHex(num) {
  var arr = new Array();

  while (num > 0) {
    remainder = num % 16;

    if (remainder < 10) {
      arr.push(remainder);
    } else if (remainder < 17) {
      var res = String.fromCharCode(remainder + 55);
      arr.push(res);
    }

    num = parseInt(num / 16);
  }

  let finalResult = arr.reverse().join('');
  return finalResult;
}

console.log(convertDecToHex(16)); // 10
console.log(convertDecToHex(160)); // A0
console.log(convertDecToHex(33)); // 21
```

**[⬆](#Questions)**
---
#### QG5
### ✍Find the sum of the perimeters of a matrix.
```js
/**
 * @param {Number}
 * @return {Number}
 * find the sum of the perimeters of a matrix
 */

const matrix = [
  [1, 1, 2, 1],
  [1, 1, 1, 1],
  [1, 1, 1, 1],
  [1, 4, 1, 1],
];

let rows = matrix.length;
let columns = matrix[0].length;

let sum = 0;

// iterating through first row
for (let i = 0; i < columns; i++) {
  sum += matrix[0][i];
}

// iterating through last row
for (let i = 0; i < columns; i++) {
  sum += matrix[rows - 1][i];
}

// iterating through first column
for (let i = 0; i < rows; i++) {
  sum += matrix[i][0];
}

// iterating through last column
for (let i = 0; i < rows; i++) {
  sum += matrix[i][columns - 1];
}

// subtracting the values of edges
sum = sum - matrix[0][0] - matrix[0][columns - 1] - matrix[rows - 1][0] - matrix[rows - 1][columns - 1];

console.log('sum of the matrix: ' + sum); // sum of the matrix: 16
```

**[⬆](#Questions)**
---
#### QG6
### ✍Currying with example.
```js
/**
 * @param {Number}
 * @return {Number}
 * Write a function which will return these outputs
 * f(1)(2)(3); // 9
 * f(2)(2)(1); // 4
 * f(2, 2, 1); // 4
 * f(); // 0
 */

function result(a, b, c) {
  if (a && b && c) {
    return (a + b) * c;
  } else if (a && b) {
    return function (val) {
      return (a + b) * val;
    };
  } else if (a) {
    return function (val1) {
      return function (val2) {
        return (a + val1) * val2;
      };
    };
  } else {
    return 0;
  }
}

console.log(result(1)(2)(3)); // 9
console.log(result(2)(2)(1)); // 4
console.log(result(2, 2, 1)); // 4
console.log(result(2, 2)(2)); // 8
console.log(result()); // 0
```

**[⬆](#Questions)**
---
#### QG7
### ✍Construct a Pyramid of numbers.
```html
<div id="result"></div>
```
```js
/**
 * @param {String}
 * @return {String}
 * Create a pyramid of numbers
 */

let text = '';
let i;
let n = 8;
for (let j = 1; j <= n; j++) {
  for (let i = 0; i < n - j; i++) {
    text += '&nbsp;&nbsp;';
  }
  for (i = 1; i < j; i++) {
    text += i;
  }
  for (i = j; i > 0; i--) {
    text += i;
  }
  text += '<br>';
}
for (let j = n - 1; j > 0; j--) {
  for (let i = 0; i < n - j; i++) {
    text += '&nbsp;&nbsp;';
  }
  for (i = 1; i < j; i++) {
    text += i;
  }
  for (i = j; i > 0; i--) {
    text += i;
  }
  text += '<br>';
}

document.getElementById('result').innerHTML = text;
```

**[⬆](#Questions)**
---
#### QG8
### ✍Reconstruct an Object (flatten nested child keys onto parent).
```js
/**
 * @param {Array}
 * @return {Number}
 * Given an Object "user". Write a function so that all the child keys (with thier values) gets added to the "user" Object. The new object should have these keys.
 */

let user = {
  name: 'Amit Khanna',
  address: {
    personal: {
      country: 'India',
      state: 'Odisha',
      city: 'Balasore',
      location: 'M.G Road',
    },
    official: {
      country: 'India',
      state: 'Karnataka',
      city: 'Bangalore',
      location: 'Manyata Tech Park, Hebbal',
    },
  },
  hobbies: {
    shows: {
      netflix: 'Friends',
      amazon_prime: 'Big Bang Theory',
    },
    movies: {
      hotstar: 'Avatar',
      netflix: 'Interstellar'
    },
  },
};

let final_object = {};

function result(obj, parent) {
  for (let key in obj) {
    if (typeof obj[key] === 'object') {
      result(obj[key], `${parent}_${key}`);
    } else {
      final_object[`${parent}_${key}`] = obj[key];
    }
  }

  return final_object;
}

const getFinalObject = result(user, 'user');
console.log(getFinalObject);

// user_address_official_city: "Bangalore"
// user_address_official_country: "India"
// user_address_official_location: "Manyata Tech Park, Hebbal"
// user_address_official_state: "Karnataka"
// user_address_personal_city: "Balasore"
// user_address_personal_country: "India"
// user_address_personal_location: "M.G Road"
// user_address_personal_state: "Odisha"
// user_hobbies_movies_hotstar: "Avatar"
// user_hobbies_movies_netflix: "Interstellar"
// user_hobbies_shows_amazon_prime: "Big Bang Theory"
// user_hobbies_shows_netflix: "Friends"
// user_name: "Amit Khanna"
```

**[⬆](#Questions)**

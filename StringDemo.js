console.log("String Methods");

let str = " Welcome to the World of JavaScript ";

// 1. charAt() - Returns the character at a specified index
console.log(str.charAt(0)); // Output: W

// 2. concat() - Jions two or more strings and retruns a new string
let str1 = "Hello";
let str2 = "World";
console.log(str1.concat(" ",str2)); // Output: HelloWorld

// 3. includes() - Checks if a string contains a specified value
console.log(str.includes("World")); // Output: true

// 4. startWith() - Checks if a string starts with a specified value
console.log(str.startsWith("Welcome")); // Output: true

// 5. endWith() - Checks if a string ends with a specified value
console.log(str.endsWith("JavaScript")); // Output: true

// 6. toUpperCase() - Converts a string to uppercase letters
console.log(str.toUpperCase()); // Output: WELCOME TO THE WORLD OF JAVASCRIPT

// 7. toLowerCase() - Converts a string to lowercase letters
console.log(str.toLowerCase()); // Output: welcome to the world of javascript

// 8. trim() - Removes whitespace from both ends of a string
console.log(str.trim()); // Output: Welcome to the World of JavaScript

// 9. split() - Splits a string into an array of substrings
console.log(str.split(" "));

// 10. substring() - Returns a part of a string between two specified indices
console.log(str.substring(1, 10)); // Output: Welcome t

// 11. replace() - Replaces a specified value with another value in a string
console.log(str.replace("World", "Universe")); // Output: Welcome to the Universe of JavaScript

// 12. indexOf() - Returns the index of the first occurrence of a specified value in a string
console.log(str.indexOf("World")); // Output: 15

// 13. lastIndexOf() - Returns the index of the last occurrence of a specified value in a string
console.log(str.lastIndexOf("World")); // Output: 15

// 14. match() - Searches a string for a specified value and returns the matches
console.log(str.match(/World/)); // Output: [ 'World', index: 15, input: ' Welcome to the World of JavaScript ', groups: undefined ]

// 15. search() - Searches a string for a specified value and returns the index of the match
console.log(str.search(/World/)); // Output: 15

// 16. repeat() - Returns a new string with a specified number of copies of a string
console.log(str.repeat(2)); // Output:  Welcome to the World of JavaScript  Welcome to the World of JavaScript

// 17. valueOf() - Returns the primitive value of a string
console.log(str.valueOf()); // Output:  Welcome to the World of JavaScript

// 18. toString() - Returns a string representing the specified object
console.log(str.toString()); // Output:  Welcome to the World of JavaScript

// 19. padStart() - Pads the current string with another string (multiple times) until the resulting string reaches the given length
console.log(str.padStart(50, "*")); // Output: *************** Welcome to the World of JavaScript

// 20. padEnd() - Pads the current string with another string (multiple times) until the resulting string reaches the given length
console.log(str.padEnd(50, "*")); // Output:  Welcome to the World of JavaScript ***************

// 21. slice() - Extracts a section of a string and returns it as a new string
console.log(str.slice(1, 10)); // Output: Welcome t

// 22. split() - Splits a string into an array of substrings
console.log(str.split(" ")); // Output: [ '', 'Welcome', 'to', 'the', 'World', 'of', 'JavaScript', '' ]

// 23. toLocaleLowerCase() - Converts a string to lowercase letters, according to the host's locale
console.log(str.toLocaleLowerCase()); // Output:  welcome to the world of javascript

// 24. toLocaleUpperCase() - Converts a string to uppercase letters, according to the host's locale
console.log(str.toLocaleUpperCase()); // Output:  WELCOME TO THE WORLD OF JAVASCRIPT

// 25. localeCompare() - Compares two strings in the current locale
console.log(str.localeCompare("Hello")); // Output: 1


# 🧹 JavaScript Username Cleaner

## 📌 About Project
This is a beginner-friendly JavaScript project that cleans a username by removing extra spaces and converting all letters into lowercase.

It uses JavaScript string methods to make usernames clean and consistent.

## 🚀 Live Demo
[Click Here to View Project](https://zaidy7433.github.io/java-script-user-name-cleaner-/)

## 🛠️ Technologies Used
- HTML5
- CSS3
- JavaScript

## ⚡ Features
- Takes username input from the user.
- Removes extra spaces using `trim()`.
- Replaces multiple spaces with a single space using `replace()`.
- Converts username into lowercase using `toLowerCase()`.
- Displays the cleaned username.

## 💻 Example Code

```javascript
var username = prompt("Enter your username:");

var cleanUsername = username.trim().replace(/\s+/g, " ").toLowerCase();

console.log("Final Username:", cleanUsername);
```

## 📤 Example Output

**Input:**
```text
     RIZWAN       BHATTI
```

**Output:**
```text
rizwan bhatti
```

## 🎯 What I Learned
- JavaScript Strings
- `trim()` Method
- `replace()` Method
- `toLowerCase()` Method
- Regular Expressions
- String Manipulation

## 👨‍💻 Author
**Zaid Bhakhrani**

---
⭐ Thanks for visiting my project!

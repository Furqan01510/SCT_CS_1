// Caesar Cipher 

const readline = require("readline");

// Create readline interface for user input
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Function to encrypt the text
function encrypt(text, shift) {
  let result = "";

  for (let i = 0; i < text.length; i++) {
    let ch = text[i];

    if (/[A-Z]/.test(ch)) {
      result += String.fromCharCode(((ch.charCodeAt(0) - 65 + shift) % 26) + 65);
    } else if (/[a-z]/.test(ch)) {
      result += String.fromCharCode(((ch.charCodeAt(0) - 97 + shift) % 26) + 97);
    } else {
      result += ch;
    }
  }

  return result;
}

// Function to decrypt the text
function decrypt(text, shift) {
  return encrypt(text, 26 - (shift % 26));
}

// Function to process Caesar Cipher
function processCaesarCipher(choice) {
  rl.question("Enter your message: ", function (message) {
    rl.question("Enter shift value (number only): ", function (shiftInput) {
      // Validate shift value
      if (!/^\d+$/.test(shiftInput)) {
        console.log("Invalid input! Please enter a valid number.");
        rl.close();
        return;
      }

      let shift = parseInt(shiftInput);
      let result = "";

      if (choice === "1") {
        result = encrypt(message, shift);
        console.log("\nEncrypted Message:", result);
      }
      else if (choice === "2") {
        result = decrypt(message, shift);
        console.log("\nDecrypted Message:", result);
      }
      else {
        console.log("\nInvalid option. Please choose 1 or 2.");
      }

      rl.close();
    });
  });
}

// Main menu
console.log("=== Caesar Cipher ===");
console.log("1. Encrypt Message");
console.log("2. Decrypt Message");

rl.question("Enter your choice: ", function (choice) {
  processCaesarCipher(choice);
});

// TODO: Create a function that validates user input
function validateUserInput(username, age, email) {
  try {
    
    if (typeof username !== "string" || username.trim().length < 6) {
      throw new Error("ValidationError: Username must be a string with at least 6 characters.");
    }

    if (typeof age !== "number" || isNaN(age) || age < 18 || age > 30) {
      throw new RangeError("ValidationError: Age must be a valid number between 18 and 30.");
    }

    
    if (typeof email !== "string" || !email.includes("@") || !email.includes(".")) {
      throw new Error("ValidationError: Please provide a valid email address.");
    }

    return { valid: true, message: `User '${username.trim()}' validated successfully.` };
  } catch (error) {
    return { valid: false, error: error.message };
  }
}

// TODO: Create a function that demonstrates multiple error types
function demonstrateErrorTypes(scenario) {
  try {
    switch (scenario) {
      case "type":
      
        const num = 42;
        num.toUpperCase();
        break;

      case "range":
        
        const invalidArray = new Array(-5);
        break;

      case "reference":
       
        console.log(undeclaredVariable);
        break;

      case "custom":
        
        const customErr = new Error("Database connection timed out.");
        customErr.name = "ConnectionError";
        throw customErr;

      default:
        console.log("No error triggered. Operation succeeded!");
    }
  } catch (error) {
    console.error(`[${error.name}] Caught: ${error.message}`);
  } finally {
    console.log(`-> Finished execution check for scenario: '${scenario}'\n`);
  }
}

// TODO: Create a collection of helper functions for string manipulation
const stringHelpers = {
  capitalizeWords(str) {
    if (typeof str !== "string") return "";
    return str
      .trim()
      .split(/\s+/)
      .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(" ");
  },

  reverseString(str) {
    if (typeof str !== "string") return "";
    return str.split("").reverse().join("");
  },

  isPalindrome(str) {
    if (typeof str !== "string") return false;
    const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, "");
    return cleaned === cleaned.split("").reverse().join("");
  },

  truncate(str, maxLength = 20) {
    if (typeof str !== "string") return "";
    if (str.length <= maxLength) return str;
    return str.slice(0, maxLength).trimEnd() + "...";
  }
};

// TODO: Create helper functions for array operations
const arrayHelpers = {
  removeDuplicates(arr) {
    if (!Array.isArray(arr)) throw new TypeError("Expected an array.");
    return [...new Set(arr)];
  },

  getSum(arr) {
    if (!Array.isArray(arr)) throw new TypeError("Expected an array.");
    return arr.reduce((total, num) => {
      if (typeof num !== "number") throw new TypeError("Array must contain only numbers.");
      return total + num;
    }, 0);
  },

  getAverage(arr) {
    if (!Array.isArray(arr) || arr.length === 0) return 0;
    return this.getSum(arr) / arr.length;
  },

  chunkArray(arr, size) {
    if (!Array.isArray(arr)) throw new TypeError("Expected an array.");
    if (typeof size !== "number" || size <= 0) throw new RangeError("Chunk size must be greater than 0.");
    
    const chunks = [];
    for (let i = 0; i < arr.length; i += size) {
      chunks.push(arr.slice(i, i + size));
    }
    return chunks;
  }
};

console.log("1. USER INPUT VALIDATION");
console.log(validateUserInput("Tau-Ha", 19, "tauha@gmail.com"));
console.log(validateUserInput("Tau", 19, "tauha@gmail.com"));   
console.log(validateUserInput("Tau-Ha",40, "tauha@gmail.com")); 
console.log(validateUserInput("Tau-Ha", 19, "tauhagmail.com"));  

console.log("2. MULTIPLE ERROR TYPES");
demonstrateErrorTypes("type");
demonstrateErrorTypes("range");
demonstrateErrorTypes("reference");
demonstrateErrorTypes("custom");

console.log("3. STRING HELPERS");
console.log("Capitalize:", stringHelpers.capitalizeWords("  hELLo wORLd from js  "));
console.log("Reverse:", stringHelpers.reverseString("JavaScript"));
console.log("Palindrome ('Racecar'):", stringHelpers.isPalindrome("Racecar"));
console.log("Truncate:", stringHelpers.truncate("Learning error handling in JavaScript is essential.", 25));

console.log("4. ARRAY HELPERS");
const sampleNumbers = [10, 20, 20, 30, 40, 40, 50];
console.log("Unique:", arrayHelpers.removeDuplicates(sampleNumbers));
console.log("Sum:", arrayHelpers.getSum([10, 20, 30]));
console.log("Average:", arrayHelpers.getAverage([10, 20, 30]));
console.log("Chunked (size 2):", arrayHelpers.chunkArray([1, 2, 3, 4, 5], 2));
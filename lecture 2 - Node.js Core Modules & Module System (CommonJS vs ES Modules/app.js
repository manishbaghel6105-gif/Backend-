const fs = require("node:fs"); // Importing the built-in 'fs' module
//  for file system operations
const fsP = require("node:fs/promises"); // Importing the promise-based 'fs' module
const path = require("node:path"); // Importing the built-in 'path' module for handling file paths
const os = require("node:os"); // Importing the built-in 'os' module for operating system-related utilities
// console.log("1");
// fs.writeFileSync("Hello.txt", "Hello, World!");
// console.log("2");
// fs.writeFile("Hello.txt", "Hello, World!", (err) => {
//   if (err) {
//     console.error(err);
//   } else {
//     console.log("File written successfully!");
//   }
// });
// console.log("3");

// -------------------><-------------------

// 1. Synchronous File Writing
// const fs = require("node:fs");

// fs.writeFileSync("hello.txt", "Hello, I am Manish.");

// console.log("Data write ho gaya");

// --------------------------> <---------------------------
// 2. Callback-Based Asynchronous File Writing

// const fs = require("node:fs");

// fs.writeFile(
//     "hello.txt",
//     "Hello, I am Manish.",
//     (err) => {
//         if (err) {
//             console.log("Bhai error aa gaya");
//         } else {
//             console.log("Data write ho gaya");
//         }
//     }
// );

// ---------------------------> <-----------------------------------
// 3. promise-Based Asynchronous File Writing
// const fsP = require("fs/promises");

// (async function writeFile() {
//   try {
//     await fsP.writeFile("hello.txt", "Hii This2343 is from promise based fs");

//     // console.log("Data write ho gaya");
//   } catch (error) {
//     console.log("Error:", error);
//   }
// })();

// console.log("2");
// ------------------------------> <-----------------------------------
// async function readFile(params) {
//   try {
//     const data = await fsP.readFile("hello.txt", "utf-8");
//     console.log(data);
//   } catch (error) {
//     console.log(error.message);
//   }
// }
// readFile();
// // console.log("2");
// ----------------------------> <-----------------------------------
// let students = {
//     name: "manish",
//     age: 16,
//     city: "Delhi",
//     gender: "male",
//   };

//   async function writeJSON() {
//     try {
//         await fsP.writeFile("users.json", JSON.stringify(students,null,2));
//         // console.log("Data write ho gaya");
//     }
//     catch (error) {
//         console.log("Error:", error);
//     }
// }

// writeJSON();

// ----------------------><---------------------
//   async function readJSON() {
//     try {
//         const data = await fsP.readFile("users.json", "utf-8");
//         const students = JSON.parse(data);
//         console.log(students);
//     }
//     catch (error) {
//         console.log("Error:", error);
//     }
// }

// readJSON();
// -------------------------------> <-----------------------------------
async function append() {
  try {
    // await fsP.appendFile("students.json", JSON.stringify(student, null, 2));
    await fsP.appendFile("hello.txt", "Hello ji\n");
  } catch (error) {
    console.log(error.message);
  }
}
append();
// -------------------------------> <-----------------------------------
// async function deleteFile(path) {
//   try {
//     await fsP.unlink(path);
//   } catch (error) {
//     console.log(error.message);
//   }
// }
// deleteFile("students. json");
// -------------------------------> <-----------------------------------
async function createFile(params) {
  try {
    // await fsP.appendFile("students.json", JSON.stringify(student, null, 2));
    await fsP.mkdir("media/photos/2026/img.png" , {
        recursive: true
    });
  } catch (error) {
    console.log(error.message);
  }
}
createFile();
// ------------------------------> <-----------------------------------
// method 1 
async function readfolder(path) {
    try {
        const files = await fsP.readdir(__dirname,
);
        console.log(files);
    } catch (error) {
        console.log(error.message);
    }
}
readfolder();

// method 2

async function readfolder(path) {
    try {
        const files = await fsP.readdir("."
);
        console.log(files);
    } catch (error) {
        console.log(error.message);
    }
}
readfolder();


// --------------------------------> <-----------------------------------

// async function rm(path) {
//     try {
//         const files = await fsP.rm("."
// );
//         console.log(files);
//     } catch (error) {
//         console.log(error.message);
//     }
// }
// rm();

// -------------------------------> <-----------------------------------

// async function rmdir(path) {
//     try {
//         const files = await fsP.rmdir("."
// );
//         console.log(files);
//     } catch (error) {
//         console.log(error.message);
//     }
// }
// rmdir();

// --------------------------------> <----------------------------------

async function readuser(params) {
    try {
        const data = await fsP.readFile("data/users.json","utf8");
        // const students = JSON.parse(data);
        console.log(data);
    } catch (error) {
        console.log(error.message);
    }
}
readuser();
// --------------------------------> <-----------------------------------

console.log("path.join -----> ",path.join("data", "users.json"));
// data\users.json
console.log("path.resolve -----> ",path.resolve("data", "users.json"));
// 'C:\Users\asus\OneDrive\Desktop\web dev\Backend\
// lecture 93 - Node.js Core Modules & Module System
//  (CommonJS vs ES Modules\data\users.json'

// --------------------------------> <-----------------------------------


// console.log(path.basename("media/photo/2026"));

// console.log(path.extname("media/photo/2026/img.png"));
// console.log(path.isAbsolute(__dirname));
// console. log(path.parse("media/photo/2026/img.png"));

// ------------------------------><-----------------------------------------

console.log("arch -----> ",os.arch()); // Returns the operating system CPU architecture (e.g., 'x64', 'arm', etc.)
console.log("cpus -----> ",os.cpus().length); // Returns the number of CPU cores
console.log("availableParallelism -----> ",os.availableParallelism()); // Returns the number of available parallelism
// console.log(os.platform());
console.log("machine -----> ",os.machine()); // Returns the machine architecture (e.g., 'x64', 'arm', etc.)
console.log("uptime -----> ",os.uptime()); // Returns the system uptime in seconds
console.log("platform -----> ",os.platform()); // Returns the operating system platform (e.g., 'win32', 'linux', 'darwin', etc.)
console.log("totalmem -----> ",os.totalmem()); // Returns the total amount of system memory in bytes
console.log("freemem -----> ",os.freemem()); // Returns the amount of free system memory in bytes




// console. log(process);

// console. log("process.argv--->",process.argv) // command line arguments

console. log("process.version--->",process.version) // node.js version

console. log("process.pid--->",process.pid) // process id

console. log("process.platform--->",process.platform) // for window -> win32 , macOs -> darwin , linux -> linux

console. log("process.uptime--->",process.uptime()) // uptime in seconds

console. log("process.memoryUsage--->",process.memoryUsage()) // memory usage of the process

console. log("process.cwd--->",process.cwd()) // current working directory

// console. log("process.argv--->",process.argv) // command line arguments



// let name = process. argv [2]
// console.log('Hii, ${name}');

let num1 = Number(process.argv [2]);
let num2 = Number(process.argv[3]); 

console.log("Sum--->",num1 + num2);

















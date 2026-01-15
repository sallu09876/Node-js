const fs = require("fs");

//function-1
function create() {
  fs.mkdir("workFolder", (err) => {
    if (err) throw err;
    console.log("Created");
  });
}

//function-2
function write() {
  fs.writeFile("workFolder/task1.txt", "task data here....", (err) => {
    if (err) throw err;
    console.log("Data added");
  });
}

//function-3
function read() {
  fs.readFile("workFolder/task1.txt", "utf8", (err, data) => {
    if (err) throw err;
    console.log("Read data", data);
  });
}

module.exports = { create, write, read };
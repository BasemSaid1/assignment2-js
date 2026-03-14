const path = require("node:path");
const fs = require("node:fs");
const fs2 = require("node:fs/promises");
const EventEmitter = require("node:events");
const os = require("node:os");
const emitter = new EventEmitter();

// 1-

/*
function fileName(filePath) {
  return path.dirname(filePath);
}
console.log(fileName("/home/user/project/index.js"));
*/

// 2-
/*
function fileName(filePath) {
  return path.basename(filePath);
}
console.log(fileName("/user/files/report.pdf"));
*/

// 3-

// function fileName(filePath) {
//   return path.join(filePath.dir, filePath.name + filePath.ext);
// }
// console.log(
//   fileName({
//     dir: "/folder",
//     name: "app",
//     ext: ".js",
//   }),
// );

// 4-
/*
function fileName(filePath) {
  return path.extname(filePath);
}
console.log(fileName("/docs/readme.md"));
*/

// 5-
/*
function fileName(filePath) {
  const parsed = path.parse(filePath);
  return {
    Name: parsed.name,
    Ext: parsed.ext,
  };
}
console.log(fileName("/home/app/main.js"));
*/

// 6-

/*
function fileName(filePath) {
  return path.isAbsolute(filePath);
}

console.log(fileName("/home/user/file.txt"));
*/

// 7-
/*
function fileName(...filePath) {
  return path.join(...filePath);
}

console.log(fileName("src", "components", "App.js"));
*/

// 8-
/*
function fileName(filePath) {
  return path.resolve(filePath);
}

console.log(fileName("./index.js"));
*/

// 9-
/*
function fileName(...filePath) {
  return path.join(...filePath);
}

console.log(fileName("/folder1", "folder2", "/file.txt"));
*/

// 10-
//  معرفش ليه مش راضي يتمسح
/*
function deleteFile(filePath) {
  fs.unlink(filePath, (err) => {
    if (err) {
      console.log(err);
      return;
    }

    console.log(`The ${path.basename(filePath)} is deleted.`);
  });
}

deleteFile("/path/to/file.txt");
*/

// 11-
/*
function createFolder(folderName) {
  try {
    fs.mkdirSync(folderName);
    console.log("Success");
  } catch (err) {
    console.log(err);
  }
}

createFolder("newFolder");
*/

// 12-
/*
emitter.on("start", () => {
  console.log("Welcome event triggered!");
});
emitter.emit("start");
*/

// 13-
/*
emitter.on("login", (user) => {
  console.log(`User logged in: ${user}`);
});
emitter.emit("login", "Ahmed");
*/

// 14-

/*
const data = fs.readFileSync("./notes.txt", "utf-8");
console.log("the file content =>", data);
*/

// 15-
/*
fs.writeFile("./async.txt", "Async save", (err) => {
  if (err) {
    console.log(err);
    return;
  }
  console.log("File written successfully");
});
*/

// 16-
/*
console.log(fs.existsSync("./notes.txt"));
*/

// 17-
/*
function System() {
  return {
    Platform: os.platform(),
    Arch: os.arch(),
  };
}

console.log(System());
*/

// part  Bonus

// function findPositive(arr, k) {
//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i] - (i + 1) >= k) {
//       return i + k;
//     }
//   }

//   return arr.length + k;
// }

// console.log(findPositive([2, 3, 4, 7, 11], 5));

// function findPositive(arr, k) {
//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i] - (i + 1) >= k) {
//       return i + k;
//     }
//   }

//   return arr.length + k;
// }

// console.log(findPositive([1, 2, 3, 4], 2));

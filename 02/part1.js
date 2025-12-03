const fs = require("fs");

const main = () => {
  let result = 0;
  const data = fs.readFileSync("./input.txt", "utf8");

  console.log(data);

  const lines = data.split(",");

  for (const line of lines) {
    const [num1, num2] = line.split("-");

    const start = Number(num1);
    const end = Number(num2);

    for (let i = start; i <= end; i++) {
      const word = String(i);
      // console.log( word.length, word.slice(0, word.length / 2 ));
      if (word.slice(0, word.length / 2) === word.slice(word.length / 2)) {
        result += i;
      }
    }
  }
  console.log(result);
};

main();

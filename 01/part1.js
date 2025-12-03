const fs = require("fs");

const main = () => {
  let current = 50;
  let result1 = 0;
  let result2 = 0;

  const data = fs.readFileSync("./input.txt", "utf8");
  const lines = data.split("\n");

  for (const line of lines) {
    const direction = line[0];
    let num = Number(line.slice(1));

    if (direction === "L") {
      num = -num;
    }

    let sum = num + current;

    while (sum > 99) {
      sum -= 99;
      result2 += 1;
    }

    while (sum < 0) {
      sum += 99;
      result2 += 1;
    }

    current = (num + (current % 100) + 100) % 100;

    if (current === 0) {
      result1 += 1;
    }
  }

  console.log(result1, result2);
};

main();

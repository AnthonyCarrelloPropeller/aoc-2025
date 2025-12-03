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
      if (cantMatch(i)) {
        result += i;
      }
    }
  }
  console.log(result);
};

function cantMatch(num) {
  const word = String(num);
  let index = 1;
  
  while (index <= word.length / 2) {
    const mul = word.length / index;
    const cu = word.slice(0, index);
    if (cu.repeat(mul) === word) {
      // console.log("found", current.repeat(multiply), word);
      return true;
    }
    index += 1;
  }

  return false;
}

main();

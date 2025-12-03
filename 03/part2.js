const fs = require("fs");

function getNextMax(start, index, line) {
   let max = 0
   let i = 0
  for (let j = start + 1; j < line.length - index; j++) { 
    if(Number(line[j]) > max) {
      max = Number(line[j])
       i = j
    }
  }
  return [max, i]
}

const main = () => {
  let result = 0;
  const data = fs.readFileSync("./input.txt", "utf8");

  console.log(data);

  const lines = data.split('\n');
  for(const line of lines) {
    let max = 0
    for (let i = 0; i < line.length - 11; i++) {
      const num1 = Number(line[i])
      const [num2, a] = getNextMax(i, 10, line )
      const [num3, b] = getNextMax(a, 9, line)
      const [num4, c] = getNextMax(b, 8, line)
      const [num5, d] = getNextMax(c, 7, line)
      const [num6, e] = getNextMax(d, 6, line)
      const [num7, f] = getNextMax(e, 5, line)
      const [num8, h] = getNextMax(f, 4, line)
      const [num9, k] = getNextMax(h, 3, line)
      const [num10, l] = getNextMax(k, 2, line)
      const [num11, m] = getNextMax(l, 1, line)
      const [num12] = getNextMax(m, 0, line)

      const sum = Number(String(num1) + String(num2) + String(num3) +  String(num4) + String(num5)  + String(num6) + String(num7) + String(num8) + String(num9) + String(num10)  + String(num11) + String(num12))           
  
      if(sum > max){
        max = sum
      }
    }
    result += max 
  }
  console.log(result);
};

main();

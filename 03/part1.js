const fs = require("fs");

const main = () => {
  let result = 0;
  const data = fs.readFileSync("./input.txt", "utf8");

  console.log(data);

  const lines = data.split('\n');
  for(const line of lines) {
    let max = 0
    for (let i = 0; i < line.length; i++) {
      const num1 = Number(line[i])
      for (let j = i + 1; j < line.length; j++) { 
        const num2 = Number(line[j])
        const sum = Number(String(num1) + String(num2))

        if(sum > max){
          max = sum
        }
      }
    
    }
    console.log(max , line)
    result += max      
  }
  console.log(result);
};

main();

console.log("File path:", __filename);
console.log("Directory:", __dirname);

setTimeout(() => console.log("Timeout executed!"), 1000);

let i = 0;
const timer = setInterval(() => {
  console.log("Interval:", i);
  console.log(timer);
  i++;
  if(i > 2) clearInterval(timer);
}, 500);

global.myMessage = "Hello global!";
console.log(global.myMessage);

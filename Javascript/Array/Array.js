const marks = [20,40,50,60,70,80];
console.log(marks[0]);
console.log(marks[1]);
console.log(marks[4]);


const name = ["Ankit", "Mohit", "Niraj", "Nikky", "Amit"];
console.log(name[2]);
console.log(name[4]);
console.log(name[3]);

const info = ["aman", 25, 25.61];
console.log(info[0]);
console.log(info[2]);
console.log(info[0][0]);

//Array methods
//1. Push : add to the end 
const arr = [1,2,3,4,5,6];
const ans = arr.push(7);
console.log(arr);

//2. POP : delete from the end and return it 
const pop = arr.pop();
console.log(pop);
console.log(arr);

//3. Shift : Delete from the start and return it
const shift = arr.shift();
console.log(arr);

//4. Unshift : add to the start
const Unshift = arr.unshift(10);
console.log(arr);
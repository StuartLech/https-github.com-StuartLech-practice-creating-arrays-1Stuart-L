let newArr = Array(7).fill("Hello");
console.log(newArr);
newArr = newArr.fill("Hi",2, 6);
console.log(newArr);

let newArr2=Array(5);
for (let i = 0; i < newArr2.length; i++) {
    newArr2[i] = i * 10; 
   }
console.log(newArr2);
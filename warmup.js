
function sum(numbers) {
  let total = 0;
  for (const num of numbers) {
    total += num;
  }
 
  return total;
}

console.log(sum([1, 2, 3])); // 6
console.log(sum([])); // 0


function findMax(numbers) {
  let max = numbers[0];
  for (const num of numbers) {
    if (num > max) 
      max = num;
    
  }
  return max

}
console.log(findMax([3, 9, 2])); // 9
console.log(findMax([-5, -1, -8])); // -1
console.log(findMax([7])); // 7

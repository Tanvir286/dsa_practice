/*------------------------------------------------
      (professional Linear Search Algorithm)
---------------------------------------------------*/ 

let linearSearch = (arr, target) => {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) {
      return i; // Return index if found
    }
  }
  return -1; // Return -1 if not found
}

// Example usage
const numbers = [10, 25, 31, 45, 50, 65, 70, 85, 90];
const target = 45;
const result = linearSearch(numbers, target);

if (result !== -1) {
  console.log(`✅ Element found at index: ${result}`);}
else {
  console.log("❌ Element not found in the array");}


/*------------------------------------------------
         (simple Linear Search Algorithm)
---------------------------------------------------*/ 

let arr = [10, 20, 5, 15, 25, 45, 100];
const target2 = 4500;
function tinearSearch(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) {
      return `${target} found at index ${i}`;
    }
  }
  return 'Not found!';
}
console.log(tinearSearch(arr, target2));

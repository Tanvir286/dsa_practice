function binarySearch(arr, target) {
  if (!Array.isArray(arr)) throw new Error("arr must be an array");

  let low = 0;
  let high = arr.length - 1;

  while (low <= high) {
    const mid = Math.floor((low + high) / 2);

    if (arr[mid] === target) return mid;

    if (target < arr[mid]) {
      high = mid - 1;
    } else {
      low = mid + 1;
    }
  }

  return -1;
}

console.log(binarySearch([2,5,7,9,12,15,18], 12)); // 4
console.log(binarySearch([2,5,7,9,12,15,18], 6));  // -1

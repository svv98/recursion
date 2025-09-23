function mergeSort(arr){
  if(arr.length <= 1) return arr
  let mid = Math.floor(arr.length/2);
  return merge(mergeSort(arr.slice(0, mid)), mergeSort(arr.slice(mid)));

  function merge(left, right){
    let result = [ ];
    let i = 0, j = 0;

    while (i < left.length && j < right.length) {
      if (left[i] < right[j]) {
        result.push(left[i]);
        i++;
      } else {
        result.push(right[j]);
        j++;
      }
    }
    return result.concat(left.slice(i)).concat(right.slice(j));
  }
  
}
console.log(mergeSort([79, 100, 105, 110]));


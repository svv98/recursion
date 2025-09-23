// Iteration
function fibs(n){
  let arr=[0,1];
  for(let i=2; i<=n; i++){
    arr.push(arr[i-2] + arr[i-1]);
  }
  return arr
}

console.log(fibs(8));

// Recursive
function fibsRec(n){
  if(n==0) return [0]
  if(n==1) return [0,1] 

  let result = fibsRec(n - 1);
  result.push(result[result.length - 1] + result[result.length - 2]);
  return result
}
console.log(fibsRec(8));
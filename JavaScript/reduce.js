nums = [10, 2, 3];

var s=0
for(let i of nums)
   s=s+i
console.log(s)


let ans=nums.reduce((a,b)=>{
return a+b;
 })
 console.log(ans)

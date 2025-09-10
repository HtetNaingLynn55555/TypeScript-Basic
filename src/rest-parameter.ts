function sum(a:number, ...nums:number[]):number{
    return a + nums.reduce((a,b)=>a+b);
}



console.log(sum(1,2,3));
console.log(sum(1,2,3,100));
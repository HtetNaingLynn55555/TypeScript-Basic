function getBigger<T extends  {
    length: number;
}>(a:T, b:T) :T{
    return a.length > b.length ? a : b;
}


let result:any = getBigger([23,434,5], [32,2])
console.log(result);

result = getBigger("hello", "hi")
console.log(result)


type pair<T, U> = [T, U];

type stringAndNumberPair = pair<string, number>;
type numberAndBooleanPair = pair<number, boolean>;


let a : stringAndNumberPair = ["a", 323];
let b :numberAndBooleanPair = [32, true]

console.log(a)
console.log(b)
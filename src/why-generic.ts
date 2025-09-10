type BoxNumber = {
    value: number;
}

let box1 : BoxNumber = {
    value: 1,
}
type BoxString = {
    value: string;
}

let box2 : BoxString = {
    value : "hello world",
}

type GenericBox<T> ={
    value : T
}

let box3 : GenericBox<number>= {
    value : 1
}

let box4 : GenericBox<string> ={
    value : "hello world",
}

let box5 : GenericBox<boolean> = {
    value : true,
}
type obj = {
    x : number;
    y : number;
}

let box6 : GenericBox<obj> = {
    value  : {
        x :32,
        y : 32
    }
}


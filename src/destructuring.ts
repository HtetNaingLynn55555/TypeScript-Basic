type Position ={
    x: number;
    y: number;
}

function display({x,y}:Position) {
    console.log(x,y);
}

display({x :10, y :100});
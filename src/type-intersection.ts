type Color = {
  color: string;
};

type Cycle = {
  radius: string;
  diameter: string;
};

type Trinangle = {
  x: number;
  y: number;
  z: number;
};

type CycleAndColor = Color & Cycle;

let redCycle: CycleAndColor = {
  color: "red",
  radius: "32",
  diameter: "323",
};

console.log(redCycle)

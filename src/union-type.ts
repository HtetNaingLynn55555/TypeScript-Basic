type strOrNumber = string | number;

function display(parameter: strOrNumber): void {
  if (typeof parameter === "string") {
    console.log(parameter.length);
  } else if (typeof parameter === "number") {
    console.log(parameter * 2);
  } else {
    throw new Error("invalid argument");
  }
}

type user = {
  name: string;
  age: number;
};

function display(user: user): user {
  return user;
}

console.log(display({ name: "htet", age: 30 }));

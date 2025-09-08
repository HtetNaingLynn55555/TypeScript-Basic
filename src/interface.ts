interface userProfile {
  name: string;
  email: string;
}

let userOne: userProfile = {
  name: "hello john",
  email: "heloo@gmail.com",
  age: 30,
};

interface userProfile {
  age: number;
}

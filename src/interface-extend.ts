interface Todo {
  title: string;
  description: string;
}

let todoOne: Todo = {
  title: "todo One",
  description: "I am description",
};

interface TodoUpgrade extends Todo {
  isDone: boolean;
}

let todoTwo: TodoUpgrade = {
  title: "hello todo tow",
  description: "I am discription two",
  isDone: false,
};

let todoList: TodoUpgrade[] = [
  {
    title: "title one",
    description: "discriptione one",
    isDone: false,
  },
  {
    title: "title one",
    description: "discriptione one",
    isDone: false,
  },
];

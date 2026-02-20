import express from "express";

const app = express();

app.use(express.json());

let todos = [];
let count = 0;
 //1. Get method
app.get("/", (req, res) => {
  res.status(200).send("Welcome to our todo app!");
});
//2. Post method
app.post("/todos", (req, res) => {
  const { title, completed } = req.body;

  const newTodo = {
    id: count + 1,
    title,
    completed,
  };
  count++;

  todos.push(newTodo);

  res.status(201).json(newTodo);
});
//3. Put method
app.put("/todos/:id", (req, res) => {
  const { id } = req.params;
  const { title, completed } = req.body;

  const todoIndex = parseInt(id) - 1;

  todos[todoIndex] = {
    id: parseInt(id),
    title,
    completed,
  };

  res.status(200).json(todos[todoIndex]);
});

app.get("/todos", (req, res) => {
  res.status(200).json(todos);
});
//4. Delete method
app.delete("/todos/:id", (req, res) => {
  const { id } = req.params;
  const todoIndex = parseInt(id) - 1;
  todos.splice(todoIndex, 1);
  res.status(200).json({ message: "Todo deleted successfully" });
});

//5. patch method
app.patch("/todos/:id", (req, res) => {
  const { id } = req.params;
  const { title, completed } = req.body;
    const todoIndex = parseInt(id) - 1;
});



app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
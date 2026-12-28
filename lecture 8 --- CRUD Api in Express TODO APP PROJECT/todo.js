
const todos = document.getElementById("todos");

// GET ALL TODOS
async function getTodos() {
  try {
    const response = await fetch("http://localhost:5005/todos", {
      method: "GET",
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message);
    }

    return result.data;

  } catch (error) {
    console.log("Error:", error.message);
    return [];
  }
}

// RENDER TODOS
async function renderTodo() {
  const data = await getTodos();

  todos.innerHTML = "";

  data.forEach((todo) => {
    const ul = document.createElement("ul");
    const li = document.createElement("li");

    li.textContent = todo.title;

    ul.appendChild(li);
    todos.appendChild(ul);
  });
}

// CALL FUNCTION
renderTodo();
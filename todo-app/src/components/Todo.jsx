import React, { useEffect, useState } from "react";

function Todo() {
  const [catchVal, setCatchVal] = useState(""); //catch value input
  const [taskList, setTaskList] = useState(() => {
    const todoItem = localStorage.getItem("AllTodos");
    return todoItem ? JSON.parse(todoItem) : [];
  }); //catch all task show list

  const [isEdit, setIsEdit] = useState(false);
  const [editTaskIndex, setEditTaskIndex] = useState(null);
  const [filter, setFilter] = useState("all"); //to catch edittask index

  useEffect(() => {
    localStorage.setItem("AllTodos", JSON.stringify(taskList));
  }, [taskList]);

  const addTodos = (e) => {
    e.preventDefault();

    if (catchVal.trim() === "") {
      alert("Add a task");
      return;
    }

    if (isEdit) {
      const updatedList = taskList.map((item, i) =>
        i === editTaskIndex ? { ...item, task: catchVal } : item,
      );
      setTaskList(updatedList);
      setIsEdit(false);
      setEditTaskIndex(null);
    } else {
      const newTask = {
        id: Date.now(),
        task: catchVal,
        status: "pending",
        createdAt: new Date().toLocaleString(), //time
      };
      setTaskList([newTask, ...taskList]);
    }

    setCatchVal("");
  };

  const deleteTask = (id) => {
    const confirmDelete = window.confirm("Are you sure?");
    if (confirmDelete) {
      setTaskList(taskList.filter((item) => item.id !== id));
    }
  };

  const toggleStatus = (id) => {
    setTaskList(
      taskList.map((item) =>
        item.id === id
          ? {
              ...item,
              status: item.status === "pending" ? "complete" : "pending",
            }
          : item,
      ),
    );
  };

  const editTask = (index) => {
    setCatchVal(taskList[index].task);
    setIsEdit(true);
    setEditTaskIndex(index);
  };

  const filteredList = taskList.filter((item) => {
    if (filter === "complete") return item.status === "complete";
    if (filter === "pending") return item.status === "pending";
    return true;
  });

  return (
    <div className="container">
      <div className="heading">
        <h1>TaskFlow</h1>
      </div>

      <form onSubmit={addTodos}>
        <input
          type="text"
          value={catchVal}
          onChange={(e) => setCatchVal(e.target.value)}
          placeholder="Enter task..."
        />
        <button type="submit">{isEdit ? "Update" : "+ Add Task"}</button>
      </form>

      <div className="comPen">
        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("complete")}>Complete</button>
        <button onClick={() => setFilter("pending")}>Pending</button>
      </div>

      <div className="todoContainer">
        {filteredList.length > 0 ? (
          filteredList.map((item, index) => (
            <div className="task" key={item.id}>
              <input
                type="checkbox"
                checked={item.status === "complete"}
                onChange={() => toggleStatus(item.id)}
              />

              <div className="todo">
                <div>
                  <span
                    style={{
                      textDecoration:
                        item.status === "complete" ? "line-through" : "none",
                    }}
                  >
                    {item.task}
                  </span>

                  <small style={{ display: "block", fontSize: "12px" }}>
                    {item.createdAt}
                  </small>
                </div>

                <div className="btn">
                  <button className="edit" onClick={() => editTask(index)}>
                    Edit
                  </button>
                  <button
                    className="delete"
                    onClick={() => deleteTask(item.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="text">No tasks available</p>
        )}
      </div>

      <div className="counter">
        <span>Total Tasks: {filteredList.length}</span>
      </div>
    </div>
  );
}

export default Todo;

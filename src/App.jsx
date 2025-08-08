import React, { useRef, useState } from "react";
import { FaTrash } from "react-icons/fa6";

const App = () => {
  const [input, setInput] = useState("");
  const [task, setTask] = useState([]);

  function AddTask() {
    if (input.trim()) {
      setTask([...task, input]);
      setInput(" ");
    }
  }

  function DeleteTask(index) {
    const update = task.filter((_, f) => f !== index);
    setTask(update);
  }

  let checkBox = useRef();

  function putTick() {
    checkBox.current.innerText = "✅";
    if (checkBox.current.innerText == "") {
      console.log("this 1 is running");
    } else {
      console.log("this 2 is running");
    }
  }

  return (
    <>
      <section>
        <div className="container">
          <div className="box">
            <div className="inputbox">
              <input
                type="text"
                placeholder="Enter your task..."
                onChange={(e) => setInput(e.target.value)}
              />
              <button id="but" onClick={AddTask}>
                Add Task
              </button>
            </div>
            <div className="Content">
              {task.map((a, d) => (
                <li key={d}>
                  <input type="checkbox" onChange={putTick} />
                  {a}
                  <span ref={checkBox}></span>
                  <button id="but2" onClick={() => DeleteTask(d)}>
                    <FaTrash />
                  </button>
                </li>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default App;

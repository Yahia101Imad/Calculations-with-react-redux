import { useState } from "react";
import "./App.css";
import { useSelector, useDispatch } from "react-redux";
import { add, divide, multiply, subtract } from "./features/calcs/calcsSlice";

function App() {
  const result = useSelector((state) => {
    return state.calcs.result
  });

  const dispatch = useDispatch();

  const [firstInput, setFirstInput] = useState('');
  const [secondInput, setSecondInput] = useState('');

  function addNumbers() {
    return dispatch(add({
      firstInput: Number(firstInput),
      secondInput: Number(secondInput),
    }));
  }
  function subtractNumbers() {
    return dispatch(subtract({
      firstInput: Number(firstInput),
      secondInput: Number(secondInput),
    }));
  }
  function divideNumbers() {
    return dispatch(divide({
      firstInput: Number(firstInput),
      secondInput: Number(secondInput),
    }));
  }
  function multiplyNumbers() {
    return dispatch(multiply({
      firstInput: Number(firstInput),
      secondInput: Number(secondInput),
    }));
  }
  return (
    <>
      <div>
        <div>
          <label>First number </label>
          <input
            type="number"
            value={firstInput}
            onChange={(e) => {
              setFirstInput(e.target.value);
            }}
          />
        </div>
        <div>
          <label>Second number </label>
          <input
            type="number"
            value={secondInput}
            onChange={(e) => {
              setSecondInput(e.target.value);
            }}
          />
        </div>
      </div>
      <div>
        <button onClick={addNumbers}>Add</button>
        <button onClick={subtractNumbers}>Subtract</button>
        <button onClick={divideNumbers}>Divide</button>
        <button onClick={multiplyNumbers}>Multiply</button>
      </div>
      <span>{result}</span>
    </>
  );
}

export default App;

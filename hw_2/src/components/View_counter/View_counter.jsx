const View_counter = ({ count, increment, decrement }) => {
  return (
    <div className="counter">
      <h1>{count}</h1>

      <div className="btnsParrent">
        <button className="plusBtn" onClick={increment}>+</button>
        <button className="minusBtn" onClick={decrement}>-</button>
      </div>
    </div>
  );
};

export default View_counter;

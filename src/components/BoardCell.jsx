import { render } from "@testing-library/react";
import React from "react";

const BoardCell = ({ value, cellPosition, cellClicked }) => {
  console.log("render child");
  return (
    <button className="board-cell" onClick={() => cellClicked(cellPosition)}>
      {value}
    </button>
  );
};

export default BoardCell;

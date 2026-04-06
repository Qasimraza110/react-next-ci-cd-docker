import React, { memo } from "react";

const TaskItem = ({ task, index, onRemove }) => {
  console.log("Rendering TaskItem:", task);
  return (
    <li style={{ margin: "5px 0" }}>
      {task} <button onClick={() => onRemove(index)}>Remove</button>
    </li>
  );
};

export default memo(TaskItem);
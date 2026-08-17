import React, { useRef, useState } from "react";

export const UserUseRefExmp = () => {
  const [val, setValue] = useState("");
  const inputRef = useRef();
  console.log("rendering");
  const display = () => {
    console.log(inputRef.current);
    console.log(inputRef.current.value);
    inputRef.current.focus();
  };
  return (
    <>
      <input
        type="text"
        ref={inputRef}
        onChange={(event) => setValue(event.target.value)}
      />
      <button onClick={display}>Submit button</button>
    </>
  );
};

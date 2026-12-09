import { useState } from "react";

const Filter = (props) => {
  const [value, setValue] = useState(null);

  const handleFilterChange = (event) => {
    setValue(event.target.value);
    props?.onChange(event.target.value);
  };

  return (
    <div style={{display: "flex", gap: "0.25em"}}>
      <span>find countries</span>
      <input type="text" onChange={handleFilterChange} />
    </div>
  );
};

export { Filter };

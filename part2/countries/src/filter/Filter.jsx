const Filter = (props) => {
  const handleFilterChange = (event) => {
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

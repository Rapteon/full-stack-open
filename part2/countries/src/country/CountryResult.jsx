import { useState } from "react";

const CountryResult = ({ data, onShowToggle }) => {
  const [showResult, setShowResult] = useState(false);
  if (!Boolean(data)) {
    return null;
  }

  const toggleShowHide = () => {
    setShowResult(!showResult);
    onShowToggle(!showResult);
  }
  return (
    <p>
      {data.name.common} <button onClick={toggleShowHide}>{!showResult ? "Show" : "Hide"}</button>
    </p>
  );
};

export default CountryResult;

import { useState } from "react";
import Country from "../country/Country";
import CountryResult from "../country/CountryResult";

const Results = ({ results }) => {
  const [shownCountry, setShownCountry] = useState(null);

  const handleShowToggle = (show, country) =>{ 
    if (show) {
      setShownCountry(country);
    }
    else {
      setShownCountry(null);
    }
  }
  if (results === null) {
    return <div>Search for a country</div>;
  }
  if (!Array.isArray(results)) {
    console.warn("Expected array of results");
    return <div></div>;
  }

  if (results.length > 10) {
    return <div>Too many matches, specify another filter.</div>;
  }

  if (results.length === 0) {
    return <div>No matches.</div>;
  }

  if (results.length === 1) {
    const result = results.at(0);
    return <Country data={result} />;
  }

  return (
    <div>
      {results.map((result) => (
        // <p key={result.name.common}>{result.name.common}</p>
        <CountryResult key={result.name.common} data={result} onShowToggle={(show) => handleShowToggle(show, result)}/>
      ))}
      <Country data={shownCountry}/>
    </div>
  );
};

export { Results };

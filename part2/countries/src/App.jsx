import { useState, useEffect } from "react";
import axios from "axios";

import "./App.css";
import { Filter } from "./filter/Filter";
import { Results } from "./results/Results";

function App() {
  const [countries, setCountries] = useState(null);
  const [results, setResults] = useState(null);
  useEffect(() => {
    const ALL_COUNTRIES_ENDPOINT = `${import.meta.env.VITE_COUNTRIES_DATA_URL}`;
    axios.get(ALL_COUNTRIES_ENDPOINT).then((response) => {
      setCountries(response.data);
    });
  }, []);

  const handleFilterChange = (filterVal) => {
    if (Array.isArray(countries)) {
      if (filterVal === "") {
        setResults([]);
      } else {
        setResults(
          countries.filter((country) => {
            const commonName = country.name.common.toLocaleLowerCase();
            return commonName.includes(filterVal.toLocaleLowerCase());
          }),
        );
      }
    }
  };

  return (
    <>
      <Filter onChange={handleFilterChange} />
      <Results results={results} />
    </>
  );
}

export default App;

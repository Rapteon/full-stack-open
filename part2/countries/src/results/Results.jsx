const Results = ({ results }) => {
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
    return (
      <div>
        <h1>{result.name.common}</h1>
        <p>Capital {result.capital[0]}</p>
        <p>Area {result.area}</p>
        <h2>Languages</h2>
        <ul>
          {Object.keys(result.languages).map((lang) => (
            <li key={lang}>{result.languages[lang]}</li>
          ))}
        </ul>
        <img
          style={{ maxWidth: "50%", border: "1px solid black" }}
          src={result.flags.svg}
          alt={`Flag of ${result.name.common}`}
        />
      </div>
    );
  }

  return (
    <div>
      {results.map((result) => (
        <p key={result.name.common}>{result.name.common}</p>
      ))}
    </div>
  );
};

export { Results };

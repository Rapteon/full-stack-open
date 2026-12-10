const Country = ({ data }) => {
  if (!Boolean(data)) {
    return null;
  }
  return (
    <div>
      <h1>{data.name.common}</h1>
      <p>Capital {data.capital[0]}</p>
      <p>Area {data.area}</p>
      <h2>Languages</h2>
      <ul>
        {Object.keys(data.languages).map((lang) => (
          <li key={lang}>{data.languages[lang]}</li>
        ))}
      </ul>
      <img
        style={{ maxWidth: "50%", border: "1px solid black" }}
        src={data.flags.svg}
        alt={`Flag of ${data.name.common}`}
      />
    </div>
  );
};

export default Country;

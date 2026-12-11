import Weather from "../weather/Weather";

const Country = ({ data }) => {
  if (!data) {
    return null;
  }
  const commonName = data.name.common;
  const firstCapital = data.capital[0];

  return (
    <div>
      <h1>{commonName}</h1>
      <p>Capital {firstCapital}</p>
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
        alt={`Flag of ${commonName}`}
      />
      <Weather city={firstCapital} latlng={data.capitalInfo.latlng}/>
    </div>
  );
};

export default Country;

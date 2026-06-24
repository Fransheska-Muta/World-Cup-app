import { useState } from "react";
import { useEffect } from "react"
import countriesData from "./allCountries.json";

function App() {
  const [countries, allCountries] = useState([]);
  const [countryChoice, SelectedCountry] = useState("");


  // Runs once when the page loads to get all data from the json and stores it inside an array in the state
  
  //   useEffect(() =>{
  //     allCountries(countriesData);
  // },[]

  useEffect(() =>{
    function getCountriesInfo() {
      allCountries(countriesData);
    }
      getCountriesInfo();
  },[]) 

  // as the countries change it stores what is selected to
  // selectedCountry then is used later on to get the image
  function countryChnage(event) {
    const country = countries.find(
      (option) => option.name === event.target.value
    );
    SelectedCountry(country);
  }

  let flagImage;

  // getting the image
  if (countryChoice === countryChoice) {
    flagImage = <img src={countryChoice.flag} />;
  }

  return (
    <>
    <section>
      <div className="heading">
        <h1>Welcome to the FIFA World Cup ^_^</h1>
      </div>

      <div className="big-one">

        <div className="selection">
          
          <select onChange={countryChnage}>
             <option> Select a country </option>
            {countries.map((country) => (
              <option value={country.name}> {country.name} </option>
            ))}
             {/* <option> Select a country </option> */}
          </select>
        </div>

        <div className="Image">
          {flagImage}
        </div>
      </div>
    </section>
  </>
  );
}

export default App;

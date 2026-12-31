import { useState } from "react";
import { COUNTRY_LIST } from "../../data/countryList";
import "./searchTask.scss";

const SearchTask = () => {
  const [inputText, setInputText] = useState("");
  const [selectedCountry, setSelectedCountry] = useState("");

  const filteredCountries = COUNTRY_LIST.filter((country) =>
    country.toLowerCase().includes(inputText.toLowerCase()),
  );

  const handleInputTextChange = (e) => {
    setInputText(e.target.value);
  };

  const handleSelectCountry = (country) => {
    setSelectedCountry(country);
  };

  const handleClear = () => {
    setInputText("");
    setSelectedCountry("");
  };
  return (
    <>
      <div className="searchContainer">
        <div className="header">
          <h3>Country task</h3>
          <h3 style={{ color: "green" }}>
            {selectedCountry ? selectedCountry : ""}
          </h3>
        </div>
        <div className="inputContainer">
          <input
            type="text"
            name=""
            placeholder="Search country"
            value={inputText}
            onChange={handleInputTextChange}
          />
          <button type="button" className="clearButton" onClick={handleClear}>
            X
          </button>
        </div>
        <div className="contryContainer">
          {filteredCountries.length > 0 ? (
            filteredCountries.map((country, index) => (
              <div
                key={index}
                className={
                  country === selectedCountry
                    ? "selectedCountryOption"
                    : "countryOption"
                }
                onClick={() => handleSelectCountry(country)}
              >
                {country}
              </div>
            ))
          ) : (
            <div style={{ padding: "10px" }}>No Data Found</div>
          )}
        </div>
      </div>
    </>
  );
};

export default SearchTask;

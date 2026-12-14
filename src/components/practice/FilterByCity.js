import React from "react";
import { useSearchParams } from "react-router";
import data from "./user.json";
import Button from "@mui/material/Button";

const FilterByCity = () => {
  const [, setSearchParams] = useSearchParams();

  const cities = [...new Set(data.map((e) => e.city))];

  return (
    <div>
      <h3>Filter By City</h3>

      {cities.map((city) => (
        <Button
          key={city}
          variant="contained"
          onClick={() => {
            setSearchParams({ city: city });
          }}
          style={{ margin: "5px" }}
        >
          {city}
        </Button>
      ))}

      <Button variant="outlined" onClick={() => setSearchParams({})}>
        All
      </Button>
    </div>
  );
};

export default FilterByCity;

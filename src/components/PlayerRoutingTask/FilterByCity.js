import React, { useMemo } from "react";
import { useSearchParams } from "react-router";

import data from "./players.json";

import Checkbox from "@mui/material/Checkbox";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormGroup from "@mui/material/FormGroup";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";

const FilterByCity = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const selectedCities = searchParams.get("city")
    ? searchParams.get("city").split(",").filter(Boolean)
    : [];

  const cities = useMemo(() => {
    const allPlayers = data.categories.flatMap((cat) => cat.players);

    return [...new Set(allPlayers.map((p) => p.city))].sort();
  }, []);

  const handleToggle = (city) => {
    const params = new URLSearchParams(searchParams);

    let updatedCities = [...selectedCities];

    if (updatedCities.includes(city)) {
      updatedCities = updatedCities.filter((item) => item !== city);
    } else {
      updatedCities.push(city);
    }

    if (updatedCities.length > 0) {
      params.set("city", updatedCities.join(","));
    } else {
      params.delete("city");
    }

    setSearchParams(params);
  };

  const handleClear = () => {
    const params = new URLSearchParams(searchParams);

    params.delete("city");

    setSearchParams(params);
  };

  return (
    <>
      <Typography variant="h6">Filter By City</Typography>

      <Box
        sx={{
          maxHeight: 250,
          overflowY: "auto",
          pr: 1,
        }}
      >
        <FormGroup>
          {cities.map((city) => (
            <FormControlLabel
              key={city}
              control={
                <Checkbox
                  checked={selectedCities.includes(city)}
                  onChange={() => handleToggle(city)}
                />
              }
              label={city}
            />
          ))}
        </FormGroup>
      </Box>

      <Button size="small" onClick={handleClear}>
        Clear Cities
      </Button>
    </>
  );
};

export default FilterByCity;

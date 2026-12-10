import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router";

const FilterByPrice = () => {
  const [min, setMin] = useState("");
  const [max, setMax] = useState("");

  const [searchParams, setSearchParams] = useSearchParams();

  useEffect(() => {
    const params = new URLSearchParams(searchParams);

    // Minimum Price
    if (min !== "" && Number(min) > 0) {
      params.set("minPrice", min);
    } else {
      params.delete("minPrice");
    }

    // Maximum Price
    if (max !== "" && Number(max) > Number(min || 0)) {
      params.set("maxPrice", max);
    } else {
      params.delete("maxPrice");
    }

    setSearchParams(params);
  }, [min, max]);

  return (
    <Stack spacing={2}>
      {/* Minimum Price */}
      <TextField
        type="number"
        variant="outlined"
        size="small"
        label="Min Price"
        value={min}
        onChange={(e) => setMin(e.target.value)}
        inputProps={{ min: 0 }}
      />

      {/* Maximum Price */}
      <TextField
        type="number"
        variant="outlined"
        size="small"
        label="Max Price"
        value={max}
        onChange={(e) => setMax(e.target.value)}
        inputProps={{ min: 0 }}
      />
    </Stack>
  );
};

export default FilterByPrice;

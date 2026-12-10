import React from "react";
import { useSearchParams } from "react-router";

import TextField from "@mui/material/TextField";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";

const FilterByAge = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const minAge = searchParams.get("minAge") || "";
  const maxAge = searchParams.get("maxAge") || "";

  const handleChange = (key, value) => {
    const params = new URLSearchParams(searchParams);

    if (value === "") {
      params.delete(key);
    } else {
      params.set(key, value);
    }

    setSearchParams(params);
  };

  const handleClear = () => {
    const params = new URLSearchParams(searchParams);

    params.delete("minAge");
    params.delete("maxAge");

    setSearchParams(params);
  };

  return (
    <Box
      sx={{
        maxHeight: 220,
        overflowY: "auto",
        pr: 1,
      }}
    >
      <h3>Filter By Age</h3>

      <Stack spacing={2}>
        <TextField
          label="Minimum Age"
          type="number"
          size="small"
          value={minAge}
          onChange={(e) => handleChange("minAge", e.target.value)}
          slotProps={{
            htmlInput: { min: 0 },
          }}
        />

        <TextField
          label="Maximum Age"
          type="number"
          size="small"
          value={maxAge}
          onChange={(e) => handleChange("maxAge", e.target.value)}
          slotProps={{
            htmlInput: { min: 0 },
          }}
        />

        <Button variant="outlined" onClick={handleClear}>
          Clear Age
        </Button>
      </Stack>
    </Box>
  );
};

export default FilterByAge;

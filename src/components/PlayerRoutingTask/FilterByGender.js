import React from "react";
import { useSearchParams } from "react-router";

import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormControl from "@mui/material/FormControl";
import FormLabel from "@mui/material/FormLabel";
import Box from "@mui/material/Box";

const FilterByGender = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const selectedGender = searchParams.get("gender") || "all";

  const handleChange = (event) => {
    const params = new URLSearchParams(searchParams);

    if (event.target.value === "all") {
      params.delete("gender");
    } else {
      params.set("gender", event.target.value);
    }

    setSearchParams(params);
  };

  return (
    <Box
      sx={{
        maxHeight: 200,
        overflowY: "auto",
        pr: 1,
      }}
    >
      <FormControl>
        <FormLabel>Filter By Gender</FormLabel>

        <RadioGroup value={selectedGender} onChange={handleChange}>
          <FormControlLabel value="all" control={<Radio />} label="All" />

          <FormControlLabel value="Male" control={<Radio />} label="Male" />

          <FormControlLabel value="Female" control={<Radio />} label="Female" />
        </RadioGroup>
      </FormControl>
    </Box>
  );
};

export default FilterByGender;

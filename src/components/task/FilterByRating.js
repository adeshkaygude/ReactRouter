import React, { useEffect, useState } from "react";

import Rating from "@mui/material/Rating";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";

import { useSearchParams } from "react-router";

const FilterByRating = () => {
  const [selected, setSelected] = useState(0);

  const [searchParams, setSearchParams] = useSearchParams();

  useEffect(() => {
    const params = new URLSearchParams(searchParams);

    if (selected > 0 && selected <= 5) {
      params.set("rating", selected);
    } else {
      params.delete("rating");
    }

    setSearchParams(params);
  }, [selected]);

  return (
    <Stack spacing={2}>
      <Typography onClick={() => setSelected(0)} sx={{ cursor: "pointer" }}>
        Clear
      </Typography>

      <Box onClick={() => setSelected(1)}>
        <Rating value={1} readOnly />
      </Box>

      <Box onClick={() => setSelected(2)}>
        <Rating value={2} readOnly />
      </Box>

      <Box onClick={() => setSelected(3)}>
        <Rating value={3} readOnly />
      </Box>

      <Box onClick={() => setSelected(4)}>
        <Rating value={4} readOnly />
        <span> & above</span>
      </Box>

      {/* <Box onClick={() => setSelected(5)}>
        <Rating value={5} readOnly />
        <span> & above</span>
      </Box> */}
    </Stack>
  );
};

export default FilterByRating;

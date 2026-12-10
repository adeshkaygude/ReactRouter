import React, { useMemo } from "react";
import { Link, useParams, useSearchParams } from "react-router";

import data from "./players.json";

import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";

const PlayerCard = ({ player }) => {
  return (
    <Card sx={{ height: "100%" }}>
      <Link
        to={`/details/${player.id}`}
        style={{
          color: "inherit",
          textDecoration: "none",
        }}
      >
        <CardMedia
          component="img"
          image={player.avatar}
          alt={player.name}
          sx={{
            height: 220,
            objectFit: "contain",
            p: 1,
          }}
        />

        <CardContent>
          <Typography variant="h6">{player.name}</Typography>

          <Typography>
            <b>Age:</b> {player.age}
          </Typography>

          <Typography>
            <b>Gender:</b> {player.gender}
          </Typography>

          <Typography>
            <b>City:</b> {player.city}
          </Typography>

          {/* <Typography color="primary" sx={{ mt: 1 }}>
            View Details
          </Typography> */}
        </CardContent>
      </Link>
    </Card>
  );
};

const PlayerList = () => {
  const { category } = useParams();

  const [searchParams] = useSearchParams();

  // Get query parameters
  const genderParam = searchParams.get("gender");
  const cityParam = searchParams.get("city");
  const minAge = searchParams.get("minAge");
  const maxAge = searchParams.get("maxAge");

  const players = useMemo(() => {
    // Step 1: Get all players with category ID
    let result = data.categories.flatMap((cat) =>
      cat.players.map((p) => ({
        ...p,
        categoryId: cat.id,
        categoryName: cat.category,
      })),
    );

    // Step 2: Category filter
    if (category && category !== "all") {
      result = result.filter((p) => p.categoryId === Number(category));
    }

    // Step 3: Gender filter
    if (genderParam && genderParam !== "all") {
      result = result.filter((p) => p.gender === genderParam);
    }

    // Step 4: City filter
    const cityArr = cityParam ? cityParam.split(",").filter(Boolean) : [];

    if (cityArr.length > 0) {
      result = result.filter((p) => cityArr.includes(p.city));
    }

    // Step 5: Minimum age filter
    if (minAge !== null && minAge !== "") {
      result = result.filter((p) => Number(p.age) >= Number(minAge));
    }

    // Step 6: Maximum age filter
    if (maxAge !== null && maxAge !== "") {
      result = result.filter((p) => Number(p.age) <= Number(maxAge));
    }

    return result;
  }, [category, genderParam, cityParam, minAge, maxAge]);

  return (
    <>
      <Typography variant="h5" sx={{ mb: 2 }}>
        Players List
      </Typography>

      <Typography sx={{ mb: 2 }}>Total Players: {players.length}</Typography>

      <Grid container spacing={2}>
        {players.map((p) => (
          <Grid key={p.id} size={{ xs: 12, sm: 6, md: 4 }}>
            <PlayerCard player={p} />
          </Grid>
        ))}
      </Grid>

      {players.length === 0 && (
        <Box sx={{ textAlign: "center", p: 4 }}>
          <Typography variant="h6">No Players Found</Typography>
        </Box>
      )}
    </>
  );
};

export default PlayerList;

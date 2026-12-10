import React from "react";
import { useParams, Link } from "react-router";

import data from "./players.json";

import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";

const PlayerDetail = () => {
  const { playerId } = useParams();

  // Find player's category
  const category = data.categories.find((cat) =>
    cat.players.some((p) => p.id === Number(playerId)),
  );

  // Find player
  const selectedPlayer = category?.players.find(
    (p) => p.id === Number(playerId),
  );

  if (!selectedPlayer) {
    return <h3>Player Not Found</h3>;
  }

  return (
    <Box sx={{ maxWidth: 500, mx: "auto" }}>
      <Card>
        <CardMedia
          component="img"
          image={selectedPlayer.avatar}
          alt={selectedPlayer.name}
          sx={{
            height: 300,
            objectFit: "contain",
            p: 2,
          }}
        />

        <CardContent>
          <Typography variant="h4" gutterBottom>
            {selectedPlayer.name}
          </Typography>

          <Typography>
            <b>Player ID:</b> {selectedPlayer.id}
          </Typography>

          <Typography>
            <b>Category:</b> {category.category}
          </Typography>

          <Typography>
            <b>Category ID:</b> {category.id}
          </Typography>

          <Typography>
            <b>Age:</b> {selectedPlayer.age}
          </Typography>

          <Typography>
            <b>Gender:</b> {selectedPlayer.gender}
          </Typography>

          <Typography>
            <b>City:</b> {selectedPlayer.city}
          </Typography>

          <Button
            component={Link}
            to={`/${category.id}`}
            variant="contained"
            sx={{ mt: 2 }}
          >
            Back to Players
          </Button>
        </CardContent>
      </Card>
    </Box>
  );
};

export default PlayerDetail;

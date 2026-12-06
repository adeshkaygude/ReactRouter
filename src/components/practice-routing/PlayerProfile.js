import React from "react";
import { useParams } from "react-router";
import data from "./players.json";

const PlayerProfile = () => {
  const { id } = useParams();

  const player = data.find((p) => p.id === Number(id));

  if (!player) {
    return <h3>Player Not Found</h3>;
  }

  return (
    <div>
      <h2>Player Profile</h2>

      <img src={player.avatar} alt={player.name} width="150" />

      <h3>{player.name}</h3>
      <p>Age: {player.age}</p>
      <p>Birth Date: {player.birthDate}</p>
    </div>
  );
};

export default PlayerProfile;

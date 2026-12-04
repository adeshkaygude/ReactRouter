import React, { useMemo } from "react";
import { useParams } from "react-router";
import data from "./players.json";

const PlayerProfile = () => {
  const { id } = useParams();

  const player = useMemo(() => {
    return data.find((p) => p.id === Number(id));
  }, [id]);

  if (!player) {
    return <h3>Player Not Found</h3>;
  }

  const { birthDate, age, avatar, name } = player;

  return (
    <>
      <h3>Player Profile</h3>

      <img src={avatar} alt={name} width="150" />

      <h2>{name}</h2>
      <p>Age: {age}</p>
      <p>Birth Date: {birthDate}</p>
    </>
  );
};

export default PlayerProfile;

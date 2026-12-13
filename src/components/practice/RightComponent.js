import React, { useMemo } from "react";
import { useParams } from "react-router";
import data from "./user.json";

const RightComponent = () => {
  const { id } = useParams();

  const user = useMemo(() => {
    return data.users.find((d) => d.id === Number(id));
  }, [id]);

  if (!user) {
    return <h3>User not found</h3>;
  }

  return (
    <>
      <h1>{user.name}</h1>
      <h2>{user.age}</h2>
      <p>{user.city}</p>
      <p>{user.gender}</p>
      <p>{user.profession}</p>
      <p>{user.email}</p>
    </>
  );
};

export default RightComponent;

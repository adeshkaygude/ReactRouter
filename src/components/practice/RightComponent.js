import React, { useMemo } from "react";
import data from "./user.json";
import { useParams } from "react-router";

const RightComponent = () => {
  const { id } = useParams();

  const users = useMemo(() => data.find((u) => u.id === Number(id)), [id]);

  if (!id) {
    return <h2>Select a user from the left side</h2>;
  }

  if (!users) {
    return <h2>User not found!</h2>;
  }

  return (
    <div>
      <h2>User Details</h2>

      <h2>Name: {users.name}</h2>
      <p>Age: {users.age}</p>
      <p>Gender: {users.gender}</p>
      <p>City: {users.city}</p>
      <p>Email: {users.email}</p>
      <p>Profession: {users.profession}</p>
    </div>
  );
};

export default RightComponent;

import React, { useMemo } from "react";
import data from "./user.json";
import { useParams, useSearchParams } from "react-router";

const RightComponent = () => {
  const { id } = useParams();

  const [searchParams] = useSearchParams();

  const city = searchParams.get("city");

  const user = useMemo(() => {
    return data.find((e) => {
      return e.id === Number(id) && (!city || e.city === city);
    });
  }, [id, city]);

  if (!id) {
    return <h2>Please select user</h2>;
  }

  if (!user) {
    return <h2>User not found in selected city</h2>;
  }

  const { name, age, gender, email, profession } = user;

  return (
    <div>
      <h2>User Details</h2>

      <p>Name: {name}</p>
      <p>Age: {age}</p>
      <p>Gender: {gender}</p>
      <p>City: {user.city}</p>
      <p>Email: {email}</p>
      <p>Profession: {profession}</p>
    </div>
  );
};

export default RightComponent;

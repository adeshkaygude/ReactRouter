import React, { useMemo } from "react";
import data from "./user.json";
import { Link, useSearchParams } from "react-router";

const LeftComponent = () => {
  const [searchParams] = useSearchParams();

  const city = searchParams.get("city");

  const filteredUsers = useMemo(() => {
    return data.filter((e) => {
      return !city || e.city === city;
    });
  }, [city]);

  return (
    <>
      <h2>Users</h2>

      {filteredUsers.map((e) => (
        <div key={e.id}>
          <Link to={`/user/${e.id}`}>{e.name}</Link>
        </div>
      ))}

      {filteredUsers.length === 0 && <p>No users found</p>}
    </>
  );
};

export default LeftComponent;

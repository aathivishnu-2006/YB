import { createContext, useState } from "react";

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [info, setInfo] = useState({
    name: "Esakki Athi Vishnu",
    age: 21,
    school: "SJS Matric School",
    college: "NATIONAL Engineering College",
    course: "B.Tech IT"
  });

  return (
    <UserContext.Provider value={{ info, setInfo }}>
      {children}
    </UserContext.Provider>
  );
};

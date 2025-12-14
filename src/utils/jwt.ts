
// import  jwt  from "jsonwebtoken";
// const SECRET_KEY = process.env.JWT_SECRET || "secret_dev_key"; 

// export const generateToken = (userId: string, email: string) => {
//   return jwt.sign(
//     { userId, email },          
//     SECRET_KEY,                 
//     { expiresIn: "1h" }         
//   );
// };
import jwt from "jsonwebtoken";

export const generateToken = (userId: string, email: string) => {
  return jwt.sign({ userId, email }, process.env.JWT_SECRET || "secret", { expiresIn: "1d" });
};

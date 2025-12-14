import jwt from "jsonwebtoken";

export const Auth = (req: any, res: any, next: any) => {
  try {
    const authorization = req.headers.authorization;
    if (!authorization) throw new Error("Veuillez vous connecter !");

    const [type, token] = authorization.split(" ");
    if (!token) throw new Error("Token manquant !");

    const decoded: any = jwt.verify(token, process.env.JWT_SECRET || "secret");
    req.userID = decoded.userId;
    next();
  } catch (error: any) {
    res.status(403).json({ message: error.message });
  }
};

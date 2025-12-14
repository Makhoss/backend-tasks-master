import { Router } from "express";
import {
  createUser,
  findAll,
  findByID,
  loginUser,
  updateByID,
  forgotPassword,
} from "./service.js";
import { Auth } from "../middleware/auth.js";

export const UserRouter = Router();

// Récupérer tous les utilisateurs
UserRouter.get("/", Auth, async (req: any, res: any) => {
  const users = await findAll();
  res.json({ users });
});

// Récupérer l'utilisateur connecté
UserRouter.get("/me", Auth, async (req: any, res: any) => {
  const user = await findByID(req.userID);
  res.json({ user });
});

// Réinitialisation mot de passe
UserRouter.get("/forgotPassword/:email", async (req: any, res: any) => {
  try {
    await forgotPassword(req.params.email);
    res.json({
      message: `Vérifiez votre email (${req.params.email}), nous vous avons envoyé un lien de réinitialisation.`,
    });
  } catch (error: any) {
    res.status(403).json({
      message: `Échec de génération du lien de réinitialisation : ${error.message}`,
    });
  }
});

// Récupérer un utilisateur par ID
UserRouter.get("/:id", Auth, async (req: any, res: any) => {
  const user = await findByID(req.params.id);
  res.json({ user });
});

// Mettre à jour un utilisateur
UserRouter.put("/:id", Auth, async (req: any, res: any) => {
  const user = await updateByID(req.params.id, req.body);
  res.json({ user });
});

// Créer un nouvel utilisateur
UserRouter.post("/", async (req: any, res: any) => {
  const user = await createUser(req.body);
  res.json({ user });
});

// Connexion
UserRouter.post("/login", async (req: any, res: any) => {
  try {
    const user = await loginUser(req.body);
    res.json(user);
  } catch (error: any) {
    res.status(403).json({ message: error.message });
  }
});

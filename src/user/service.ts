import { PrismaClient } from "@prisma/client";
import { hash, compare } from "bcrypt";
import { generateToken } from "../utils/jwt.js";
import { sendEmail } from "../utils/sendMail.js";

const prisma = new PrismaClient();

// Récupérer tous les utilisateurs
export const findAll = async () => prisma.user.findMany();

// Récupérer un utilisateur par ID
export const findByID = async (id: string) => {
  const user = await prisma.user.findUnique({ where: { id } });
  if (!user) throw new Error(`Utilisateur non trouvé avec ID : ${id}`);
  return user;
};

// Créer un utilisateur
export const createUser = async (body: any) => {
  body.password = await hash(body.password, 10);
  return prisma.user.create({ data: body });
};

// Connexion utilisateur
export const loginUser = async (body: any) => {
  const user = await prisma.user.findUnique({ where: { email: body.email } });
  if (!user) throw new Error("L'utilisateur n'existe pas");

  const isSamePassword = await compare(body.password, user.password);
  if (!isSamePassword) throw new Error("Mot de passe incorrect");

  const token = generateToken(user.id, user.email);
  return { token, user: { id: user.id, firstname: user.firstname, lastname: user.lastname, email: user.email } };
};

// Mise à jour utilisateur
export const updateByID = async (id: string, body: any) => {
  const user = await prisma.user.findUnique({ where: { id } });
  if (!user) throw new Error(`Utilisateur non trouvé avec ID : ${id}`);

  const updatedData = {
    firstname: body.firstname || user.firstname,
    lastname: body.lastname || user.lastname,
    email: body.email || user.email,
  };

  return prisma.user.update({ where: { id }, data: updatedData });
};

// Mot de passe oublié
export const forgotPassword = async (email: string) => {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) throw new Error(`Utilisateur non trouvé avec email : ${email}`);

  const token = generateToken(user.id, user.email);
  const link = `http://localhost:5173/resetPassword/${token}`;
  await sendEmail({ to: email, subject: "Réinitialisation de mot de passe", html: `<a href="${link}">Réinitialiser votre mot de passe</a>` });
};

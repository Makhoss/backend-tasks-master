import { PrismaClient, TaskStatus } from "@prisma/client";
import { CreateTask } from "@src/type";

const prisma = new PrismaClient();

export const findAll = async (
  filters: { status: string; search: string; sortBy: string; sortOrder: string },
  userID: string
) => {
  if (!userID) throw new Error("l'ID de l'utilisateur n'existe pas");

  const { status, search, sortBy, sortOrder } = filters;

  const statusMap: Record<string, TaskStatus> = {
    pending: TaskStatus.PENDING,
    starting: TaskStatus.STARTING,
    finishing: TaskStatus.FINISHING,
  };

  const whereClause: any = { userID };

  if (status && statusMap[status.toLowerCase()]) {
    whereClause.status = statusMap[status.toLowerCase()];
  }

  if (search.trim() !== "") {
    whereClause.OR = [
      { title: { contains: search, mode: "insensitive" } },
      { description: { contains: search, mode: "insensitive" } },
    ];
  }

  let orderByClause: any = undefined;

  if (sortBy) {
    orderByClause = {
      [sortBy]: sortOrder === "desc" ? "desc" : "asc",
    };
  } else {
    orderByClause = { createdAt: "desc" };
  }

  return await prisma.task.findMany({
    where: whereClause,
    orderBy: orderByClause,
  });
};

export const findByID = async (id: string) => {
  return await prisma.task.findUnique({ where: { id } });
};

export const createTask = async (body: CreateTask) => {
  return await prisma.task.create({
    data: {
      title: body.title,
      description: body.description,
      status: TaskStatus.PENDING,
      userID: body.userID,
    },
  });
};

export const startingTask = async (id: string) => {
  const task = await prisma.task.findUnique({ where: { id } });
  if (!task) throw new Error(`Tâche non trouvée avec cet ID: ${id}`);
  if (task.status === TaskStatus.STARTING)
    throw new Error("Tâche déjà commencée");

  return await prisma.task.update({
    where: { id },
    data: { status: TaskStatus.STARTING },
  });
};

export const finishingTask = async (id: string) => {
  const task = await prisma.task.findUnique({ where: { id } });
  if (!task) throw new Error(`Tâche non trouvée avec cet ID: ${id}`);
  if (task.status === TaskStatus.PENDING)
    throw new Error("Commencez la tâche d'abord");
  if (task.status === TaskStatus.FINISHING)
    throw new Error("Tâche déjà terminée");

  return await prisma.task.update({
    where: { id },
    data: { status: TaskStatus.FINISHING },
  });
};

export const deleteByID = async (id: string) => {
  return await prisma.task.delete({ where: { id } });
};

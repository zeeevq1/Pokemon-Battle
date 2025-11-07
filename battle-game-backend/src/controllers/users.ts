import type { RequestHandler } from 'express';
import { isValidObjectId } from 'mongoose';
import { User } from '#models';
import { userInputSchema, userSchema } from '#schemas';
import { number, type z } from 'zod/v4';

type UserInputDTO = z.infer<typeof userInputSchema>;
type UserDTO = z.infer<typeof userSchema>;
type SuccessMsg = { message: string };

export const getUsers: RequestHandler<{}, UserDTO[]> = async (_req, res) => {
  const users = await User.find().lean();
  res.json(users);
};

export const createUser: RequestHandler<{}, UserDTO, UserInputDTO> = async (req, res) => {
  const newUser = await User.create<UserInputDTO>(req.body);
  res.status(201).json(newUser);
};

export const getSingleUser: RequestHandler<{ id: string }, UserDTO> = async (req, res) => {
  const {
    params: { id }
  } = req;
  if (!isValidObjectId(id)) throw new Error('Invalid id', { cause: 400 });
  const user = await User.findById(id).lean();
  if (!user) throw new Error(`User with id of ${id} doesn't exist`, { cause: 404 });
  res.send(user);
};

export const updateUser: RequestHandler<{ id: string }, UserDTO, UserInputDTO> = async (req, res) => {
  const {
    params: { id },
    body: { firstName, lastName, email, password, roles, score, points },
    currentUser
  } = req;

  const { wins, losses } = score || { wins: 0, losses: 0 };

  if (!isValidObjectId(id)) throw new Error('Invalid id', { cause: 400 });

  if (!currentUser) throw new Error(`user with id of ${id} doesn't exist`, { cause: { status: 404 } });

  currentUser.firstName = firstName;
  currentUser.lastName = lastName;
  currentUser.email = email;
  currentUser.password = password;
  currentUser.roles = roles;
  currentUser.points = points || 0;
  currentUser.score = { wins: wins, losses: losses };

  const updatedUser = await currentUser.save();

  res.json(updatedUser);
};

export const deleteUser: RequestHandler<{ id: string }, SuccessMsg> = async (req, res) => {
  const {
    params: { id }
  } = req;
  if (!isValidObjectId(id)) throw new Error('Invalid id', { cause: 400 });
  const deletedUser = await User.findByIdAndDelete(id);
  if (!deletedUser) throw new Error(`User with id of ${id} doesn't exist`, { cause: 404 });
  res.json({ message: `User with id of ${id} was deleted` });
};

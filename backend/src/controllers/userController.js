const userService = require("../services/userService");

const create = async (req, res) => {
  try {
    const user = await userService.createUser(req.body);
    return res.status(201).json(user);
  } catch (err) {
    console.log(err);
    return res.status(400).json({ error: "Could not create user" });

  }
};

const list = async (_req, res) => {
  const users = await userService.listUsers();
  res.json(users);
};

const getById = async (req, res) => {
  const { id } = req.params;
  const users = await userService.getUserById(id);
  res.json(users);
};

const setRole = async (req, res) => {
  const { id } = req.params;
  const { roleId } = req.params;
  const updated = await userService.assignRole(id, roleId);
  if (!updated) return res.status(404).json({ error: "User or Role not found" });
  res.json(updated);
};

module.exports = { create, list, setRole, getById };

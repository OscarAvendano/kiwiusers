const roleService = require("../services/roleService");

const create = async (req, res) => {
  const role = await roleService.createRole(req.body);
  if (!role) return res.status(404).json({ error: "Team not found" });
  return res.status(201).json(role);
};

const list = async (_req, res) => {
  const roles = await roleService.listRoles();
  res.json(roles);
};

module.exports = { create, list };
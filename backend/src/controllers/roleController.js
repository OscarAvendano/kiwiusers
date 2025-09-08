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

async function remove(req, res) {
  try {
    const result = await roleService.deleteRole(parseInt(req.params.id));
    res.json(result);
  } catch (err) {
    res.status(404).json({ error: err.message });
  }
}

async function update(req, res) {
  try {
    const updated = await roleService.updateRole(
      parseInt(req.params.id),
      req.body
    );
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}


module.exports = { create, list, remove, update };
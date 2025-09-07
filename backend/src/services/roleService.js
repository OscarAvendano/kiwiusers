const { AppDataSource } = require("../config/data-source");

async function createRole(data) {
  const roleRepo = AppDataSource.getRepository("Role");
  const teamRepo = AppDataSource.getRepository("Team");

  const team = await teamRepo.findOne({ where: { id: Number(data.teamId) } });
  if (!team) return null;

  const role = roleRepo.create({ name: data.name, type: data.type, team });
  return await roleRepo.save(role);
}

async function listRoles() {
  const repo = AppDataSource.getRepository("Role");
  return await repo.find({ relations: ["team"] });
}

module.exports = { createRole, listRoles };

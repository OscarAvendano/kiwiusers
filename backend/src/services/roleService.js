const { AppDataSource } = require("../config/data-source");
const { Role } = require("../entities/Role");
const { Team } = require("../entities/Team");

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

async function deleteRole(id) {
  const repo = AppDataSource.getRepository(Role);
  const role = await repo.findOne({ where: { id } });

  if (!role) {
    throw new Error("Role not found");
  }

  await repo.remove(role);
  return { message: "Role deleted successfully" };
}

async function updateRole(id, data) {
  const repo = AppDataSource.getRepository(Role);
  const role = await repo.findOne({ where: { id } });

  if (!role) {
    throw new Error("Role not found");
  }

  role.name = data.name ?? role.name;
  role.type = data.type ?? role.type;

  if (data.teamId) {
    const teamRepo = AppDataSource.getRepository(Team);
    const team = await teamRepo.findOne({ where: { id: data.teamId } });
    if (!team) throw new Error("Team not found");
    role.team = team;
  }

  const updated = await repo.save(role);
  return updated;
}


module.exports = { createRole, listRoles, deleteRole, updateRole };

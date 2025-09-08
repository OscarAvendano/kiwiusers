const { AppDataSource } = require("../config/data-source");

async function createTeam(data) {
  const repo = AppDataSource.getRepository("Team");
  const team = repo.create(data);
  return await repo.save(team);
}

async function listTeams() {
  const repo = AppDataSource.getRepository("Team");
  return await repo.find();
}

async function updateTeam(id, data) {
  const repo = AppDataSource.getRepository("Team");
  const team = await repo.findOneBy({ id: parseInt(id) });
  if (!team) {
    throw new Error(`Team with id ${id} not found`);
  }
  delete data.id;
  repo.merge(team, data);
  return await repo.save(team);
}

async function deleteTeam(id) {
  const repo = AppDataSource.getRepository("Team");
  const team = await repo.findOneBy({ id: parseInt(id) });
  if (!team) {
    throw new Error(`Team with id ${id} not found`);
  }
  await repo.remove(team);
  return { message: `Team ${id} deleted successfully` };
}
module.exports = { createTeam, listTeams, updateTeam, deleteTeam };

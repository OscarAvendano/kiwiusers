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

module.exports = { createTeam, listTeams };

const teamService = require("../services/teamService");

const create = async (req, res) => {
  try {
    const team = await teamService.createTeam(req.body);
    return res.status(201).json(team);
  } catch {
    return res.status(400).json({ error: "Could not create team" });
  }
};

const list = async (_req, res) => {
  const teams = await teamService.listTeams();
  res.json(teams);
};

module.exports = { create, list };
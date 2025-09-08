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

async function update(req, res) {
  try {
    const team = await teamService.updateTeam(req.params.id, req.body);
    if (!team) return res.status(404).json({ error: "Team not found" });
    res.json(team);
  } catch (err) {
    console.error("Error updating team:", err);
    res.status(500).json({ error: "Could not update team" });
  }
}

async function remove(req, res) {
  try {
    const result = await teamService.deleteTeam(req.params.id);
    if (!result) return res.status(404).json({ error: "Team not found" });
    res.json({ message: "Team deleted" });
  } catch (err) {
    console.error("Error deleting team:", err);
    res.status(500).json({ error: "Could not delete team" });
  }
}

module.exports = { create, list, update, remove };
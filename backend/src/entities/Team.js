const { EntitySchema } = require("typeorm");

const Team = new EntitySchema({
  name: "Team",
  tableName: "teams",
  columns: {
    id: { type: "integer", primary: true, generated: "increment" },
    name: { type: "text" },
    leaderName: { type: "text" },
    teamEmail: { type: "text" }
  }
});

module.exports = { Team };
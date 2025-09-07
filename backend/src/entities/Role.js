const { EntitySchema } = require("typeorm");

const Role = new EntitySchema({
  name: "Role",
  tableName: "roles",
  columns: {
    id: { type: "integer", primary: true, generated: "increment" },
    name: { type: "text" },
    type: { type: "text" }
  },
  relations: {
    team: {
      type: "many-to-one",
      target: "Team",
      joinColumn: true,
      nullable: false
    }
  }
});

module.exports = { Role };

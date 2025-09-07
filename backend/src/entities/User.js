const { EntitySchema } = require("typeorm");

const User = new EntitySchema({
  name: "User",
  tableName: "users",
  columns: {
    id: { type: "integer", primary: true, generated: "increment" },
    firstName: { type: "text" },
    lastName: { type: "text" },
    city: { type: "text", nullable: true },
    birthDate: { type: "text" },
    personalEmail: { type: "text", unique: true },
    registrationDate: { type: "text" }
  },
  relations: {
    role: {
      type: "many-to-one",
      target: "Role",
      joinColumn: true,
      nullable: true
    },
    credential: {
      type: "one-to-one",
      target: "Credential",
      inverseSide: "user"
    }
  }
});

module.exports = { User };

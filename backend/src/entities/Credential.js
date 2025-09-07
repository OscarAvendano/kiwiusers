const { EntitySchema } = require("typeorm");

const Credential = new EntitySchema({
  name: "Credential",             
  tableName: "credentials",       
  columns: {
    id: { type: "integer", primary: true, generated: "increment" },
    corporateEmail: { type: "text", unique: true },
    password: { type: "text" }
  },
  relations: {
    user: {
      type: "one-to-one",
      target: "User",            
      joinColumn: true,           
      onDelete: "CASCADE"
    }
  }
});

module.exports = { Credential };

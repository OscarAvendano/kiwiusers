const { DataSource } = require("typeorm");
const { User } = require("../entities/User");
const { Credential } = require("../entities/Credential");
const { Team } = require("../entities/Team");
const { Role } = require("../entities/Role");

const AppDataSource = new DataSource({
  type: "sqlite",
  database: "database.sqlite",
  entities: [User, Credential, Team, Role],
  synchronize: true,
  logging: true
});

module.exports = { AppDataSource };

const { AppDataSource } = require("../config/data-source");
const { buildCorporateEmail, getRandomPassword } = require("./helpers");

async function createUser(data) {
  const userRepo = AppDataSource.getRepository("User");
  const credRepo = AppDataSource.getRepository("Credential");
  const roleRepo = AppDataSource.getRepository("Role");

  let role = null;
  if (data.roleId) {
    role = await roleRepo.findOneBy({ id: data.roleId });
    if (!role) {
      throw new Error(`Role with id=${data.roleId} not found`);
    }
  }

  const user = userRepo.create({
    firstName: data.firstName,
    lastName: data.lastName,
    city: data.city,
    birthDate: data.birthDate,
    personalEmail: data.personalEmail,
    registrationDate: data.registrationDate,
    role: role || null
  });

  const savedUser = await userRepo.save(user);

  let corporateEmail = buildCorporateEmail(savedUser.firstName, savedUser.lastName);
  let suffix = 1;
  while (await credRepo.findOne({ where: { corporateEmail } })) {
    suffix += 1;
    corporateEmail = buildCorporateEmail(savedUser.firstName, savedUser.lastName)
      .replace("@", `${suffix}@`);
  }

  const password = await getRandomPassword();

  const cred = credRepo.create({
    corporateEmail,
    password,
    user: savedUser
  });
  const savedCred = await credRepo.save(cred);

  savedUser.credential = savedCred;
  return await userRepo.save(savedUser);
}

async function listUsers() {
  const repo = AppDataSource.getRepository("User");
  return await repo.find({ relations: ["role", "credential"] });
}

async function getUserById(id) {
  const repo = AppDataSource.getRepository("User");
  return await repo.findOne({ where: { id: Number(id) }, relations: ["role", "credential"] });
}

async function assignRole(userId, roleId) {
  const userRepo = AppDataSource.getRepository("User");
  const roleRepo = AppDataSource.getRepository("Role");

  const user = await userRepo.findOne({ where: { id: Number(userId) } });
  const role = await roleRepo.findOne({ where: { id: Number(roleId) }, relations: ["team"] });

  if (!user || !role) return null;

  user.role = role;
  return await userRepo.save(user);
}

module.exports = { createUser, listUsers, assignRole, getUserById };
const axios = require("axios");

function normalize(str) {
  const result = str
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/\s+/g, "");

  console.log(`[normalize] input="${str}" → output="${result}"`);
  return result;
}

function buildCorporateEmail(firstName, lastName) {
  const email = `${normalize(firstName)}.${normalize(lastName)}@kiwibot.com`;
  console.log(`Corporate email created - firstName="${firstName}", lastName="${lastName}", email="${email}"`);
  return email;
}

async function getRandomPassword() {
  try {
    console.log("Requesting password from genratr API...");
    const { data } = await axios.get(`${PASS_API_URL}`);

    if (data?.password) {
      console.log(`Using API password`);
      return data.password;
    }
  } catch (err) {
    console.error("Password API error:", err.message);
  }

  const fallback =
    Math.random().toString(36).slice(-16) +
    Math.random().toString(36).slice(-16);

  console.log(`Using fallback password`);
  return fallback;
}

module.exports = { buildCorporateEmail, getRandomPassword };

const { promisify } = require("util");

// creates an async delay for N milliseconds
const delay = promisify(setTimeout);

module.exports = { delay };

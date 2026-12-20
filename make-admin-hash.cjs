// Usage: node scripts/make-admin-hash.js "your-strong-password"
// Prints the value for PRIMO_ADMIN_PASSWORD_HASH. Never commit the output.
const crypto = require("crypto");
const password = process.argv[2];
if (!password || password.length < 16) {
  console.error("Use a password of at least 16 characters.");
  process.exit(1);
}
const N = 16384, r = 8, p = 1;
const salt = crypto.randomBytes(16);
const hash = crypto.scryptSync(password, salt, 64, { N, r, p, maxmem: 64 * 1024 * 1024 });
console.log(["scrypt", N, r, p, salt.toString("hex"), hash.toString("hex")].join("$"));

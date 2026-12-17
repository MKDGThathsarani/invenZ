const bcrypt = require('bcryptjs');

const passwords = {
  admin:   'Admin@123',
  manager: 'Manager@123',
  staff:   'Staff@123'
};

(async () => {
  console.log('=== BCRYPT HASHES ===\n');
  for (const [role, pwd] of Object.entries(passwords)) {
    const hash = await bcrypt.hash(pwd, 10);
    console.log(`${role.toUpperCase()}: ${pwd}`);
    console.log(`  ${hash}\n`);
  }
})();
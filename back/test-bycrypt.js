const bcrypt = require('bcryptjs');

bcrypt.hash("123456", 4).then(hash => {
  console.log("Hash generado:", hash);
});


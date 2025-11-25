const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const { SECRET } = require("../middleware/auth");

const validCredentials = {
  username: "admin",
  password: '$2b$10$SiGpO9CH83FePscU.G0/muRieAuHCp1cmPVLr35wNF0zj5f3U4lOG' //hashed password for admin123
};

const login = async (request, response) => {
  const { username, password } = request.body;

  if (username !== validCredentials.username)
    return response.status(401).send({ error: "Invalid username" });

  const isPasswordMatched = await bcrypt.compare(password, validCredentials.password);
  if (!isPasswordMatched)
    return response.status(401).send({ error: "Invalid password" });
  const payload = {username: validCredentials.username}
  const token = jwt.sign(
    payload,
    SECRET,
    { expiresIn: "8h" }
  );

  response.send({ token });
}

module.exports = { login };

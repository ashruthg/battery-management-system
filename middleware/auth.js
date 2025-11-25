const jwt = require("jsonwebtoken");

const SECRET = process.env.JWT_SECRET;

const authenticateToken = (request, response, next) => {
    let jwtToken;
  const authHeader = request.headers["authorization"];
  if (authHeader !== undefined){
    jwtToken = authHeader.split(' ')[1]
  }
  if (jwtToken === undefined){
    response.status(401)
    response.send('Token Required')
  }
  else {
    jwt.verify(jwtToken, SECRET, async (error, payload) => {
        if (error) {
            response.status(401)
            response.send('Invalid JWT Token')
        }
        else {
            next()
        }
    })
  }
}

module.exports = { authenticateToken, SECRET };

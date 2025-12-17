const JWT_SECRET = "JWT_SECRET";

async function authMiddleware(req, res, next) {
  try {
    const token = req.headers["Authorization"] || req.headers["authorization"];

    if (!token) {
      res.json({ error: "Token Not Found!" });
    }
    if (token.indexOf("Bearer") !== 0) {
      res.json({ message: "Token format invalid" });
    }

    const tokenString = token.split(" ")[1];
    jwt.verify(tokenString, JWT_SECRET, (err, decodedToken) => {
      if (err) {
        res.json({ message: "Broken Or Expired Token" });
      }

      if (!decodedToken.role) {
        res.json({ error: "Error: Role missing" });
      }
      const userRole = decodedToken.role;
      if (userRole.indexOf(userRole) === -1)
        res.json({ message: "User not authorized" });

      req.user = decodedToken;
      next();
    });
  } catch (error) {
    console.error(error);
  }
}

module.exports = { authMiddleware };

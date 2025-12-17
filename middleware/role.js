const roles = {
  user: ["USER", "ADMIN"],
};

function checkRole(role) {
  return (req, res, next) => {
    const userRole = req.user.role;
    if (roles[userRole].includes(role)) {
      next();
    } else {
      return res.status(403).json({ message: "Unauthorized access" });
    }
  };
}

module.exports = { checkRole };

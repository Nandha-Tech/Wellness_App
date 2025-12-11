/**
 * roleMiddleware allows us to protect routes based on user roles.
 * Example: router.post("/programs", auth, allowRoles("TRAINER", "ADMIN"), handler)
 */
function allowRoles(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ message: "Not authenticated" });
    }
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ message: "Forbidden: insufficient role" });
    }
    next();
  };
}

module.exports = { allowRoles };
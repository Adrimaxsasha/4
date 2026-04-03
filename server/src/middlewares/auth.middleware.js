const jwt = require("jsonwebtoken");

const authorize = (...authorizedRoles) => {
  return (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ 
        message: "Unauthorized: token missing or invalid format" 
      });
    }

    const token = authHeader.split(" ")[1];

    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      req.user = {
        id: decoded.id,
        email: decoded.email,
        role: decoded.role,
      };

      if (authorizedRoles.length && !authorizedRoles.includes(decoded.role)) {
        return res.status(403).json({ 
          message: "Forbidden: insufficient permissions" 
        });
      }

      next();
    } catch (error) {
      return res.status(401).json({ 
        message: "Unauthorized: invalid or expired token" 
      });
    }
  };
};

module.exports = authorize;
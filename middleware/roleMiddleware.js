/**
 * @param {...String} allowedRoles - e.g., 'admin', 'consultant', 'staff'
 */
module.exports = (...allowedRoles) => {
    return (req, res, next) => {
        if (!req.user) {
            return res.status(401).json({ msg: 'Unauthorized' });
        }

        if (!allowedRoles.includes(req.user.role)) {
            return res.status(403).json({ 
                msg: `Access Denied: Role '${req.user.role}' does not have permission.` 
            });
        }

        next();
    };
};
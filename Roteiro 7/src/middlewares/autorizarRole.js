function autorizarRole(rolePermitida) {

    return (req, res, next) => {

        if (!req.user) {
            return res.status(401).json({
                error: 'Usuário não autenticado.'
            });
        }

        if (req.user.role !== rolePermitida) {
            return res.status(403).json({
                error: 'Você não possui permissão para acessar esta rota.'
            });
        }

        next();
    };
}

module.exports = autorizarRole;

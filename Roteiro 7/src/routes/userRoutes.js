const express = require('express');

const router = express.Router();

const authMiddleware = require('../middlewares/authMiddleware');
const autorizarRole = require('../middlewares/autorizarRole');

router.get('/me', authMiddleware, (req, res) => {
    res.json({
        message: 'Dados do usuário autenticado!',
        user: req.user
    });
});

router.get(
    '/admin',
    authMiddleware,
    autorizarRole('admin'),
    (req, res) => {
        res.json({
            message: 'Bem-vindo à área administrativa!'
        });
    }
);

module.exports = router;

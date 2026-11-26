const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const users = require('../utils/users');

// CADASTRO
exports.register = async (req, res, next) => {
    try {
        const { name, email, password, role } = req.body;

        // Validação
        if (!name || !email || !password) {
            return res.status(400).json({
                error: 'Preencha todos os campos obrigatórios.'
            });
        }

        if (password.length < 6) {
            return res.status(400).json({
                error: 'A senha deve ter pelo menos 6 caracteres.'
            });
        }

        const emailExists = users.find(
            user => user.email === email
        );

        if (emailExists) {
            return res.status(409).json({
                error: 'Email já cadastrado.'
            });
        }

        // Não permitir cadastro público como admin
        const newUser = {
            id: Date.now(),
            name,
            email,
            password: await bcrypt.hash(password, 10),
            role: 'user'
        };

        users.push(newUser);

        return res.status(201).json({
            message: 'Usuário cadastrado com sucesso!'
        });

    } catch (error) {
        next(error);
    }
};


// LOGIN
exports.login = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                error: 'Informe email e senha.'
            });
        }

        const user = users.find(
            user => user.email === email
        );

        if (!user) {
            return res.status(401).json({
                error: 'Credenciais inválidas.'
            });
        }

        const passwordMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!passwordMatch) {
            return res.status(401).json({
                error: 'Credenciais inválidas.'
            });
        }

        // Gerando JWT com a role
        const token = jwt.sign(
            {
                id: user.id,
                email: user.email,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: process.env.JWT_EXPIRES_IN || '2m'
            }
        );

        return res.json({
            message: 'Login realizado com sucesso!',
            token
        });

    } catch (error) {
        next(error);
    }
};

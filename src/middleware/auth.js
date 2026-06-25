const jwt = require('jsonwebtoken');
const { Usuario } = require('../models');

module.exports = async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ error: 'Token não fornecido. Faça login para acessar este recurso.' });
  }

  const parts = authHeader.split(' ');

  if (parts.length !== 2) {
    return res.status(401).json({ error: 'Erro no token. Formato deve ser: Bearer [token]' });
  }

  const [scheme, token] = parts;

  if (!/^Bearer$/i.test(scheme)) {
    return res.status(401).json({ error: 'Token malformatado. Formato deve ser: Bearer [token]' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'supersecrettokenkey123');
    
    // Opcional: Verificar se o usuário ainda existe no banco
    const usuario = await Usuario.findByPk(decoded.id);
    if (!usuario) {
      return res.status(401).json({ error: 'Token inválido. Usuário correspondente não encontrado.' });
    }

    req.user = {
      id: usuario.id,
      email: usuario.email
    };

    return next();
  } catch (err) {
    return res.status(401).json({ error: 'Token inválido ou expirado.' });
  }
};

const jwt = require ('jsonwebtoken');

function authenticate (req, res, next) {
     const token = req.headers.authorization;

     if (!token) {
          return res.status(401).json({ message: 'Token não fornecido' });
     }

     try {
          const decoded = jwt.verify(token, process.env.SECRET_KEY);
          req.userId = decoded.id;
          next();
     }    catch (err) {
          return res.status(401).json({ message: 'Token inválido'});
     }
}

module.exports = authenticate
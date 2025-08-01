const SECRET_KEY = process.env.SECRET_KEY;
console.log('Secret Key:', SECRET_KEY); // Adicione esta linha
if (!SECRET_KEY) {
  throw new Error('SECRET_KEY não está definida!');
}
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const express = require('express');
const router = express.Router();

const users = [];

router.post('/register', (req, res) => {
     const { name, email, password }  = req.body; 

     if (!name || !email || !password ) {
          return res.status(400).json({ message: 'Todos os campos são obrigatórios.' });
     }

     const emailLower = email.toLowerCase();

     const userExist = users.find(user => user.email === emailLower);
     if (userExist) {
          return res.status(409).json({ message: 'E-mail já cadastrado.'});
     }

     const hashedPassword = bcrypt.hashSync(password, 10);

     users.push({
          id: Date.now(),
          name,
          email: emailLower,
          password: hashedPassword
     });

     res.status(201).json({ message: 'Usuário cadastrado com sucesso!'});
}); 

router.post('/login', (req, res) => {
     
     const { email, password } = req.body;

     if(!email || !password) {
          return res.status(400).json({ message: 'E-mail e senha são obrigatórios.'});
     }

     const emailLower = email.toLowerCase();
     const user = users.find(user => user.email === emailLower);

     if (!user) {
          return res.status(401).json({ message: 'E-mail ou senha inválidos.' });
     }

     const passwordMatch = bcrypt.compareSync(password, user.password);

     if (!passwordMatch) {
          return res.status(401).json({ message : 'E-mail ou senha inválidos.' });
     }

     const token = jwt.sign({ id: user.id }, SECRET_KEY, { expiresIn: '10m' });

     res.status(200).json({ message: 'Login bem-sucedido!', token });
});

module.exports = router;
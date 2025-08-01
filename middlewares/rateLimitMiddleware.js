const requestCounts = {};

function rateLimit(req, res, next) {
     const userId = req.userId || req.ip;

     if (!requestCounts[userId]) {
          requestCounts[userId] = 1;     
          
          setTimeout(() => {
               delete requestCounts[userId];
          },10 * 60 * 1000);
     } else {
          requestCounts[userId]++;
     }

     const limit = req.userId ? 10 : 3;

     if (requestCounts[userId] > limit) {
          return res.status(429).json({ message: 'Limite de requisições excedido.' });
     }

     next();
}

module.exports = rateLimit;
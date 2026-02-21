const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('Site funcionando 🚀');
});

app.listen(80, '0.0.0.0', () => {
  console.log('Servidor rodando na porta 80');
});

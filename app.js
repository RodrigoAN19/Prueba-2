const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('Estado de pedido: EN CAMINO');
});

if (require.main === module) {
  app.listen(3000, () => {
    console.log('Servidor activo en puerto 3000');
  });
}

module.exports = app;

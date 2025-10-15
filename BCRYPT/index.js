const express = require('express');
const bcrypt = require('bcrypt');

const app = express();
const port = 3000;

app.use(express.json());

app.post('/generar-hash', async (req, res) => {
  try {
    const { user, password } = req.body;

    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    res.status(200).json({
      user: user,
      password: password,
      hash: hashedPassword,
    });
  } catch (error) {
    res.status(500).json({ message: 'Error al procesar la solicitud' });
  }
});

app.post('/login', async (req, res) => {
  try {
    const { password, hash } = req.body;

    // Compara la contraseña de la petición con el hash guardado
    const match = await bcrypt.compare(password, hash);

    if (match) {
      res.status(200).json({ message: 'Acceso concedido' });
    } else {
      res.status(200).json({ message: 'Acceso denegado' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Error al procesar la solicitud' });
  }
});

app.listen(port, () => {
  console.log(`Servidor corriendo en http://localhost:${port}`);
});
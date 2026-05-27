const express = require("express");
const app = express();

require("dotenv").config();

app.use(express.json());

const usuarioRoutes = require("./routes/usuarioRoutes");

app.use("/api/usuarios", usuarioRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en puerto ${PORT}`);
});
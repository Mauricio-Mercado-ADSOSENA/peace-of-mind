const conexion = require("../config/db");


// CREAR USUARIO
const crearUsuario = (req, res) => {
  const { nombre, correo, telefono, direccion } = req.body;

  const sql = `
    INSERT INTO usuarios(nombre, correo, telefono, direccion)
    VALUES (?, ?, ?, ?)
  `;

  conexion.query(
    sql,
    [nombre, correo, telefono, direccion],
    (error, resultado) => {
      if (error) {
        return res.status(500).json(error);
      }

      res.json({
        mensaje: "Usuario creado correctamente",
        id: resultado.insertId
      });
    }
  );
};


// CONSULTAR TODOS LOS USUARIOS
const obtenerUsuarios = (req, res) => {
  const sql = "SELECT * FROM usuarios";

  conexion.query(sql, (error, resultados) => {
    if (error) {
      return res.status(500).json(error);
    }

    res.json(resultados);
  });
};


// CONSULTAR USUARIO POR ID
const obtenerUsuarioPorId = (req, res) => {
  const { id } = req.params;

  const sql = "SELECT * FROM usuarios WHERE id = ?";

  conexion.query(sql, [id], (error, resultados) => {
    if (error) {
      return res.status(500).json(error);
    }

    res.json(resultados[0]);
  });
};


// ACTUALIZAR USUARIO
const actualizarUsuario = (req, res) => {
  const { id } = req.params;

  const { nombre, correo, telefono, direccion } = req.body;

  const sql = `
    UPDATE usuarios
    SET nombre = ?, correo = ?, telefono = ?, direccion = ?
    WHERE id = ?
  `;

  conexion.query(
    sql,
    [nombre, correo, telefono, direccion, id],
    (error, resultado) => {
      if (error) {
        return res.status(500).json(error);
      }

      res.json({
        mensaje: "Usuario actualizado correctamente"
      });
    }
  );
};


// ELIMINAR USUARIO
const eliminarUsuario = (req, res) => {
  const { id } = req.params;

  const sql = "DELETE FROM usuarios WHERE id = ?";

  conexion.query(sql, [id], (error, resultado) => {
    if (error) {
      return res.status(500).json(error);
    }

    res.json({
      mensaje: "Usuario eliminado correctamente"
    });
  });
};


module.exports = {
  crearUsuario,
  obtenerUsuarios,
  obtenerUsuarioPorId,
  actualizarUsuario,
  eliminarUsuario
};
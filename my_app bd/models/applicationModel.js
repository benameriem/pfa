const db = require('../db');

const Application = {
  getAll: async () => {
    const [rows] = await db.query('SELECT * FROM applications');
    return rows;
  },

  getById: async (id) => {
    const [rows] = await db.query('SELECT * FROM applications WHERE id = ?', [id]);
    return rows[0];
  },

  create: async (data) => {
    const { name, theme, performance, department, status } = data;
    const [result] = await db.query(
      'INSERT INTO applications (name, theme, performance, department, status) VALUES (?, ?, ?, ?, ?)',
      [name, theme, performance, department, status]
    );
    return { id: result.insertId, ...data };
  },

  update: async (id, data) => {
    const { name, theme, performance, department, status } = data;
    await db.query(
      'UPDATE applications SET name=?, theme=?, performance=?, department=?, status=? WHERE id=?',
      [name, theme, performance, department, status, id]
    );
    return { id, ...data };
  },

  delete: async (id) => {
    await db.query('DELETE FROM applications WHERE id = ?', [id]);
    return { message: 'Application supprimée avec succès' };
  }
};

module.exports = Application;

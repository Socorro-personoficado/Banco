const Banco = require('./Banco');

class Usuario {
  constructor() {
    this._gmail = null;
    this._nomeUsuario = null;
    this._senhaUsuario = null;
  }

  // Getters e Setters
  get gmail() { return this._gmail; }
  set gmail(value) { this._gmail = value; return this; }

  get nomeUsuario() { return this._nomeUsuario; }
  set nomeUsuario(value) { this._nomeUsuario = value; return this; }

  get senhaUsuario() { return this._senhaUsuario; }
  set senhaUsuario(value) { this._senhaUsuario = value; return this; }

  // Criar novo usuário
  async create() {
    const con = await Banco.getConexao();
    const sql = `
      INSERT INTO Usuario (gmail, Nome_usuario, Senha_usuario)
      VALUES (?, ?, ?)`;
    try {
      const [res] = await con.execute(sql, [
        this._gmail,
        this._nomeUsuario,
        this._senhaUsuario
      ]);
      return res.affectedRows > 0;
    } catch (err) {
      console.error("Erro ao criar usuário:", err);
      return false;
    }
  }

  // Atualizar dados do usuário
  async update() {
    const con = await Banco.getConexao();
    const sql = `
      UPDATE Usuario 
      SET Nome_usuario = ?, Senha_usuario = ?
      WHERE gmail = ?`;
    try {
      const [res] = await con.execute(sql, [
        this._nomeUsuario,
        this._senhaUsuario,
        this._gmail
      ]);
      return res.affectedRows > 0;
    } catch (err) {
      console.error("Erro ao atualizar usuário:", err);
      return false;
    }
  }

  // Atualizar somente a senha
  async updateSenha() {
    const con = await Banco.getConexao();
    const sql = `
      UPDATE Usuario 
      SET Senha_usuario = ?
      WHERE gmail = ?`;
    try {
      const [res] = await con.execute(sql, [
        this._senhaUsuario,
        this._gmail
      ]);
      return res.affectedRows > 0;
    } catch (err) {
      console.error("Erro ao atualizar senha:", err);
      return false;
    }
  }

  // Autenticar login do usuário
  async autenticar() {
    const con = await Banco.getConexao();
    const sql = `
      SELECT COUNT(*) AS qtd 
      FROM Usuario 
      WHERE gmail = ? AND Senha_usuario = ?`;
    try {
      const [rows] = await con.execute(sql, [
        this._gmail,
        this._senhaUsuario
      ]);
      return rows[0].qtd > 0;
    } catch (err) {
      console.error("Erro na autenticação:", err);
      return false;
    }
  }

  // Buscar usuário pelo email
  async readByGmail() {
    const con = await Banco.getConexao();
    const sql = `SELECT * FROM Usuario WHERE gmail = ?`;
    try {
      const [rows] = await con.execute(sql, [this._gmail]);
      return rows[0] || null;
    } catch (err) {
      console.error("Erro ao buscar usuário:", err);
      return null;
    }
  }

  // Buscar todos os usuários
  async readAll() {
    const con = await Banco.getConexao();
    try {
      const [rows] = await con.execute(`SELECT * FROM Usuario`);
      return rows;
    } catch (err) {
      console.error("Erro ao listar usuários:", err);
      return [];
    }
  }

  // Deletar usuário
  async delete() {
    const con = await Banco.getConexao();
    const sql = `DELETE FROM Usuario WHERE gmail = ?`;
    try {
      const [res] = await con.execute(sql, [this._gmail]);
      return res.affectedRows > 0;
    } catch (err) {
      console.error("Erro ao deletar usuário:", err);
      return false;
    }
  }
}

module.exports = Usuario;
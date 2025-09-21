import { connection } from './connection.js';


export async function inserirSala(nome, usuarioId) {
    const comando = `
        INSERT INTO sala (nome, usuario_id) VALUES (?, ?);
    `
    const [resposta] = await connection.execute(comando, [nome, usuarioId]);
    return resposta.insertId;
}


export async function buscarSalaPorId(salaId) {
    const comando = `
        SELECT id, nome, usuario_id 
          FROM sala 
         WHERE id = ?;
    `
    const [resposta] = await connection.execute(comando, [salaId]);
    return resposta[0];
}


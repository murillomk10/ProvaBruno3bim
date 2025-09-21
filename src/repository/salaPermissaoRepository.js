import { connection } from './connection.js';

export async function inserirPermissao(salaId, usuarioId, aprovado) {
    const comando = `
        INSERT INTO salaPermissao (sala_id, usuario_id, aprovado) 
        VALUES (?, ?, ?);
    `;
    await connection.execute(comando, [salaId, usuarioId, aprovado]);
}

export async function aprovarPermissao(salaId, usuarioId) {
    const comando = `
        UPDATE salaPermissao 
        SET aprovado = TRUE 
        WHERE sala_id = ? AND usuario_id = ?; 
    `;
    await connection.execute(comando, [salaId, usuarioId]);
}

export async function verificarPermissaoSala(salaId, usuarioId) {
    const comando = `
        SELECT id 
        FROM salaPermissao 
        WHERE sala_id = ? AND usuario_id = ? AND aprovado = TRUE;
    `;
    const [linhas] = await connection.execute(comando, [salaId, usuarioId]);
    return linhas.length > 0; 
}
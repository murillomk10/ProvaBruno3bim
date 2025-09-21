import { Router } from 'express';
import { getAuthentication } from '../utils/jwt.js';

import * as salaPermissaoRepo from '../repository/salaPermissaoRepository.js';
import * as chatRepo from '../repository/chatRepository.js';

const endpoints = Router();
const autenticador = getAuthentication();

endpoints.post('/chat/:sala', autenticador, async (req, resp) => {
    const usuarioId = req.user.id;
    const salaId = req.params.sala;
    const { mensagem } = req.body;
    const permitido = await salaPermissaoRepo.verificarPermissaoSala(salaId, usuarioId);

    if (!permitido) {
        return resp.status(400).send({error: 'voce nao tem permisaoa pra enviar mensagem na sala!!! my bed' });
    }
    await chatRepo.inserirMensagem(usuarioId, salaId, mensagem);
    resp.status(201).send({ notificacao: 'sua mensagem foi enviada' });
});

endpoints.get('/chat/:sala', autenticador, async (req, resp) => {
    const usuarioId = req.user.id;
    const salaId = req.params.sala;
    const permitido = await salaPermissaoRepo.verificarPermissaoSala(salaId, usuarioId);
    
    
    
    
    if (!permitido) {
        return resp.status(403).send({ erro: 'Você não tem permissão para ver as mensagens desta sala' });
    }
    const mensagens = await chatRepo.listarMensagensPorSala(salaId)   ;
    resp.send(mensagens)
});


export default endpoints;
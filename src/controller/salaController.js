import { Router } from 'express';
import { getAuthentication } from '../utils/jwt.js';

import * as salaRepo from '../repository/salaRepository.js';
import * as salaPermissaoRepo from '../repository/salaPermissaoRepository.js';

const endpoints = Router();
const autenticador = getAuthentication();


endpoints.post('/sala', autenticador, async (req, resp) => {
    let sala = req.body;
    let usuarioId = req.user.id;
    
    if (!sala || !sala.nome) {
        resp.status(400).send({error: 'a sala tem que ter nomeeee!!!'});
    } else {
        const salaId = await salaRepo.inserirSala(sala.nome, usuarioId);
        await salaPermissaoRepo.inserirPermissao(salaId, usuarioId);
        sala.id = salaId;
        sala.usuario_id = usuarioId;
        resp.status(201).send(sala);
    }
});

export default endpoints;
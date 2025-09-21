import { Router } from 'express';
import { getAuthentication } from '../utils/jwt.js';

import * as salaPermissaoRepo from '../repository/salaPermissaoRepository.js';
import * as salaRepo from '../repository/salaRepository.js';

const endpoints = Router();
const autenticador = getAuthentication();

endpoints.post('/sala/:sala/entrar', autenticador, async (req, resp) => {
    const usuarioId = req.user.id;
    const salaId = req.params.sala;
    const sala = await salaRepo.buscarSalaPorId(salaId);
    
    if (sala.usuario_id === usuarioId) {
        resp.status(400).send({ error: 'tu ja é o criador meu correligionario' });
    }
    const jaTemPermissao = await salaPermissaoRepo.verificarPermissaoSala(salaId, usuarioId);
    if (jaTemPermissao) {
        resp.status(400).send({error: 'Você já tem permissão para entrar nesta sala' });
    }
    await salaPermissaoRepo.inserirPermissao(salaId, usuarioId, false);
    resp.status(202).send();
});

endpoints.post('/sala/:sala/aprovar/:usuario', autenticador, async (req, resp) => {
    const salaId = req.params.sala;
    const usuarioId = req.params.usuario;
    const adminId = req.user.id;
    const sala = await salaRepo.buscarSalaPorId(salaId);

    if (!sala) {
        return resp.status(404).send({ error: 'sem sala' });
    }

    if (sala.usuario_id !== adminId) {
        return resp.status(403).send({ error: 'Apenas o criador da sala pode aprovar permissões' });
    }

    await salaPermissaoRepo.aprovarPermissao(salaId, usuarioId);
    resp.status(200).send({ permissao: 'Permissão foi aprovada' });
});

export default endpoints;

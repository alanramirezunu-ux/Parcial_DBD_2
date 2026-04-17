const express = require("express");
const router = express.Router();
const testDao = require("../dao/test.dao");

router.get('/', async (req, res) => {
    try {
        const result = await testDao.getAll();
        res.json(result);
    } catch (error) {
        res.status(500).send(error.message);
    }
});

router.get('/:id', async (req, res) => {
    try {
        const result = await testDao.getById(req.params.id);
        if (!result) return res.status(404).send('Candidato no encontrado');
        res.json(result);
    } catch (error) {
        res.status(500).send(error.message);
    }
});

router.post('/', async (req, res) => {
    try {
        const result = await testDao.create(req.body);
        res.json(result);
    } catch (error) {
        res.status(400).send(error.message);
    }
});


router.post('/postulaciones', async (req, res) => {
    try {
        const { user_id, job_offer_id } = req.body;
        const result = await testDao.registrarPostulacion(user_id, job_offer_id);
        res.json(result);
    } catch (error) {
        res.status(422).send(error.message);
    }
});

router.get('/postulaciones/:id', async (req, res) => {
    try {
        const result = await testDao.consultarEstado(req.params.id);
        res.json(result);
    } catch (error) {
        res.status(404).send(error.message);
    }
});

module.exports = router;
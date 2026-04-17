const { poolTalento, poolEmpleos } = require('../services/mysql.service');


const getAll = async () => {
    const [rows] = await poolTalento.execute('SELECT * FROM user');
    return rows;
};

const getById = async (id) => {
    const [rows] = await poolTalento.execute('SELECT * FROM user WHERE id = ?', [id]);
    return rows[0] || null;
};

const create = async (candidato) => {
    const { name, email, status, certifications } = candidato;
    const [result] = await poolTalento.execute(
        'INSERT INTO user (name, email, status, certifications) VALUES (?, ?, ?, ?)',
        [name, email, status || 'active', certifications || '']
    );
    return { insertId: result.insertId, mensaje: 'Candidato registrado exitosamente' };
};


const registrarPostulacion = async (user_id, job_offer_id) => {

    const candidato = await getById(user_id);
    if (!candidato) {
        throw new Error(`El candidato con ID ${user_id} no existe en db_talento`);
    }
    if (candidato.status !== 'active') {
        throw new Error(`El candidato no está activo. Estado actual: ${candidato.status}`);
    }

    const [ofertaRows] = await poolEmpleos.execute(
        'SELECT * FROM job_offers WHERE id = ?', [job_offer_id]
    );
    if (ofertaRows.length === 0) {
        throw new Error(`La oferta con ID ${job_offer_id} no existe`);
    }
    const oferta = ofertaRows[0];

    const [yaExiste] = await poolEmpleos.execute(
        'SELECT id FROM postulations WHERE user_id = ? AND job_offer_id = ?',
        [user_id, job_offer_id]
    );
    if (yaExiste.length > 0) {
        throw new Error(`El candidato ya se postuló a esta oferta`);
    }

    const [habilidadesRequeridas] = await poolEmpleos.execute(
        'SELECT required_hability, min_level FROM postulations_has_jo WHERE job_offer_id = ?',
        [job_offer_id]
    );

    if (habilidadesRequeridas.length > 0) {
        const [habilidadesCandidato] = await poolTalento.execute(
            'SELECT name, level FROM habilities WHERE user_id = ?',
            [user_id]
        );

        const cumple = habilidadesRequeridas.some(req =>
            habilidadesCandidato.some(hab =>
                hab.name === req.required_hability && hab.level >= req.min_level
            )
        );

        if (!cumple) {
            throw new Error(`El candidato no cumple con las habilidades requeridas para esta oferta`);
        }
    }
    const [result] = await poolEmpleos.execute(
        'INSERT INTO postulations (user_id, job_offer_id, status, date) VALUES (?, ?, ?, NOW())',
        [user_id, job_offer_id, 'pending']
    );

    return {
        insertId: result.insertId,
        mensaje: 'Postulación registrada exitosamente',
        candidato: candidato.name,
        oferta: oferta.title || oferta.name
    };
};


const consultarEstado = async (id) => {
    const [rows] = await poolEmpleos.execute(
        `SELECT p.id, p.user_id, p.job_offer_id, p.status, p.date,
                jo.title AS oferta
         FROM postulations p
         JOIN job_offers jo ON p.job_offer_id = jo.id
         WHERE p.id = ?`,
        [id]
    );
    if (rows.length === 0) {
        throw new Error(`No se encontró la postulación con ID ${id}`);
    }
    return rows[0];
};

module.exports = { getAll, getById, create, registrarPostulacion, consultarEstado };
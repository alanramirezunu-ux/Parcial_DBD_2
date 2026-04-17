// Post Elements - Candidato
const postButton = document.getElementById("postBtn");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const statusInput = document.getElementById("status");
const certInput = document.getElementById("certifications");


const postularButton = document.getElementById("postularBtn");
const userIdInput = document.getElementById("user_id");
const jobOfferIdInput = document.getElementById("job_offer_id");


const consultarButton = document.getElementById("consultarBtn");
const postulacionIdInput = document.getElementById("postulacion_id");


const getAllButton = document.getElementById("getAllBtn");
const idInput = document.getElementById("id");
const getOneButton = document.getElementById("getOneBtn");

postButton.addEventListener('click', async function () {
    const data = {
        name: nameInput.value,
        email: emailInput.value,
        status: statusInput.value,
        certifications: certInput.value
    };

    try {
        const response = await fetch('/test', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        });

        const message = await response.text();
        document.getElementById('postSqlResult').innerText = message;

    } catch (error) {
        document.getElementById('postSqlResult').innerText = 'Error: ' + error.message;
    }
});

postularButton.addEventListener('click', async function () {
    const data = {
        user_id: Number(userIdInput.value),
        job_offer_id: Number(jobOfferIdInput.value)
    };

    try {
        const response = await fetch('/test/postulaciones', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        });

        const message = await response.text();
        document.getElementById('postularSqlResult').innerText = message;

    } catch (error) {
        document.getElementById('postularSqlResult').innerText = 'Error: ' + error.message;
    }
});


consultarButton.addEventListener('click', async function () {
    const id = postulacionIdInput.value;

    try {
        const response = await fetch(`/test/postulaciones/${id}`);

        const message = await response.text();
        document.getElementById('consultarSqlResult').innerText = message;

    } catch (error) {
        document.getElementById('consultarSqlResult').innerText = 'Error: ' + error.message;
    }
});


getAllButton.addEventListener('click', async function () {
    try {
        const response = await fetch('/test');

        const message = await response.text();
        document.getElementById('getAllResult').innerText = message;

    } catch (error) {
        document.getElementById('getAllResult').innerText = 'Error: ' + error.message;
    }
});


getOneButton.addEventListener('click', async function () {
    const id = idInput.value;

    try {
        const response = await fetch(`/test/${id}`);

        const message = await response.text();
        document.getElementById('getOneResult').innerText = message;

    } catch (error) {
        document.getElementById('getOneResult').innerText = 'Error: ' + error.message;
    }
});
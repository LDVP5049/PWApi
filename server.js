const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

let tareas = [
    { id: 1, titulo: "Crear la API", completado: true },
    { id: 2, titulo: "Hostear la API", completado: false },
    { id: 3, titulo: "Consumir la API en PWA", completado: false }
];
let nextId = 4;

app.use(cors()); 
app.use(express.json());

//Metodos de la API

app.get('/api/tareas', (req, res) => {
    res.json(tareas);
});

app.post('/api/tareas', (req, res) => {
    const nuevaTarea = {
        id: nextId++,
        titulo: req.body.titulo || 'Tarea sin título',
        completado: false
    };

    tareas.push(nuevaTarea);
    res.status(201).json(nuevaTarea);
});

app.delete('/api/tareas/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const indice = tareas.findIndex(t => t.id === id);

    if (indice !== -1) {
        tareas.splice(indice, 1); 
        res.status(204).send(); 
    } else {
        res.status(404).json({ mensaje: "Tarea no encontrada" });
    }
});

app.listen(PORT, () => {
    console.log(`🚀 API corriendo en http://localhost:${PORT}`);
});
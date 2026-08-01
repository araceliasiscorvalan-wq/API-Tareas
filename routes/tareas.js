const express = require("express");
const router = express.Router();

const Tarea = require("../models/Tarea");


// Obtener todas las tareas
router.get("/", async (req, res) => {
    try {
        const tareas = await Tarea.find();
        res.json(tareas);

    } catch (error) {
        res.status(500).json({
            mensaje: "Error al obtener tareas",
            error: error.message
        });
    }
});


// Obtener una tarea por ID
router.get("/:id", async (req, res) => {
    try {
        const tarea = await Tarea.findById(req.params.id);

        if (!tarea) {
            return res.status(404).json({
                mensaje: "Tarea no encontrada"
            });
        }

        res.json(tarea);

    } catch (error) {
        res.status(500).json({
            mensaje: "Error al buscar tarea",
            error: error.message
        });
    }
});


// Crear una tarea
router.post("/", async (req, res) => {
    try {

        console.log(req.body);
        const nuevaTarea = new Tarea({
            titulo: req.body.titulo,
            descripcion: req.body.descripcion,
            fechaLimite: req.body.fechaLimite,
            completada: req.body.completada,
            prioridad: req.body.prioridad,
            etiquetas: req.body.etiquetas
        });

        await nuevaTarea.save();

        res.status(201).json(nuevaTarea);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            mensaje: "Error al guardar la tarea",
            error: error.message
        });
    }
});


// Actualizar una tarea
router.put("/:id", async (req, res) => {
    try {
        const tareaActualizada = await Tarea.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        if (!tareaActualizada) {
            return res.status(404).json({
                mensaje: "Tarea no encontrada"
            });
        }

        res.json(tareaActualizada);

    } catch (error) {
        res.status(500).json({
            mensaje: "Error al actualizar la tarea",
            error: error.message
        });
    }
});


// Eliminar una tarea
router.delete("/:id", async (req, res) => {
    try {
        const tareaEliminada = await Tarea.findByIdAndDelete(req.params.id);

        if (!tareaEliminada) {
            return res.status(404).json({
                mensaje: "Tarea no encontrada"
            });
        }

        res.json({
            mensaje: "Tarea eliminada correctamente",
            tarea: tareaEliminada
        });

    } catch (error) {
        res.status(500).json({
            mensaje: "Error al eliminar la tarea",
            error: error.message
        });
    }
});


// Marcar tarea como completada
router.put("/:id/completar", async (req, res) => {
    try {
        const tarea = await Tarea.findByIdAndUpdate(
            req.params.id,
            {
                completada: true
            },
            {
                new: true
            }
        );

        if (!tarea) {
            return res.status(404).json({
                mensaje: "Tarea no encontrada"
            });
        }

        res.json(tarea);

    } catch (error) {
        res.status(500).json({
            mensaje: "Error al completar tarea",
            error: error.message
        });
    }
});


// Obtener tareas por prioridad
router.get("/prioridad/:nivel", async (req, res) => {
    try {
        const tareas = await Tarea.find({
            prioridad: req.params.nivel
        });

        res.json(tareas);

    } catch (error) {
        res.status(500).json({
            mensaje: "Error al buscar tareas por prioridad",
            error: error.message
        });
    }
});


// Obtener tareas próximas a vencer
router.get("/proximas-vencer/:dias", async (req, res) => {
    try {
        const hoy = new Date();

        const fechaLimite = new Date();
        fechaLimite.setDate(
            hoy.getDate() + Number(req.params.dias)
        );

        const tareas = await Tarea.find({
            fechaLimite: {
                $gte: hoy,
                $lte: fechaLimite
            }
        });

        res.json(tareas);

    } catch (error) {
        res.status(500).json({
            mensaje: "Error al buscar tareas próximas a vencer",
            error: error.message
        });
    }
});


module.exports = router;
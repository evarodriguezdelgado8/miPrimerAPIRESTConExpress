// Importar el módulo de Express
import express from "express";
//const express = require('express');

// Crear una instancia de la aplicación Express
const app = express();

// Middleware para poder procesar datos en formato JSON
app.use(express.json());


const clientesRoutes = require('./routes/clientes/clientesRoutes');
app.use('/clientes', clientesRoutes);

//Lanzar servidor
const PORT = 3000;
app.listen(PORT, () => {
    console.log('Servidor escuchando en http://localhost:3000');
});






/*
// Definir una ruta básica (endpoint) de prueba
app.get("/", (req, res) => {
    res.send("Hola soy Eva");
});

//http://localhost:3000/clientes?nombre=eva&apellido=rodriguez
app.get("/clientes", (req, res) => {
    const nombre = req.query.nombre;
    const apellido = req.query.apellido;

    if(apellido ==null){
        res.send("Listado de clientes " + nombre);
    }else{
        res.send("Listado de clientes " + nombre+ " " + apellido);
    }
    
});

//http://localhost:3000/clientes/1
//:id permito que mi endpoint pueda acceder a distinntos parametros dependiendo del id
app.get("/clientes/:id", (req, res) => {
    //Params
    const id = req.params.id;    
    res.send("Listado de clientes:" + id);    
});


app.get("/productos", (req, res) => {
    res.send("Listado de productos");
});

app.post("/productos", (req, res) => {
    const contenido = req.body;
    const nombre1= req.query.nombre1;

    /*
    for (let index = 0; index < contenido; index++) {
        const element = contenido[index];
        console.log(element);
    }
    */
  
    //console.log(contenido);
  /*  res.send("Listado de productos, es una llamada POST" + nombre1 + " " + contenido.nombre + " " + contenido.apellido);
});


app.put("/productos", (req, res) => {
    res.send("Listado de productos, es una llamada PUT");
});

app.get("/pedidos", (req, res) => {
    res.send("Listado de pedidos");
});

// Definir el puerto donde escuchará el servidor
const PORT = 3000;

// Iniciar el servidor y escuchar peticiones en el puerto definido
app.listen(PORT, () => {
    console.log(`✅ Servidor en ejecución: http://localhost:${PORT}`);
});
*/
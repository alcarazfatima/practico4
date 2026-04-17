import 'dotenv/config';
import express from 'express'

//constantes
const PORT = process.env.PORT;
const app = express();

// middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }))

//motor de plantillas 
app.set('view engine', 'pug');
app.set('views', './views');

//rutas
app.get('/', (req, res) => {
    res.render('index')

});
app.get('/gastos', (req, res) => {
    res.render('gastos')

});
app.get('/categorias', (req, res) => {
    res.render('categorias')

});
// servidor 
app.listen(PORT, (err) => {
    if (err) {
        console.error(`Error al iniciar el servidor:`, err);
        return;
    }
    console.log(`Servidor escuchando en el puerto ${PORT}`);

});
import express from 'express';
import cors from 'cors';
import morgan from 'morgan';

import { getPrice } from './controller/getPrice.mjs';

const app = express();
const PORT = 3000;

app.use(morgan('dev'));
app.use(express.json());
app.use(
	cors({
		origin: `http://localhost:5173`, //URL de desarrollo
		credentials: false,
	})
);

app.get('/', async (req, res) => {
	res.json(await getPrice());
});

app.listen(PORT, () => {
	console.log(`Servidor corriendo en http://localhost:${PORT}`);
});

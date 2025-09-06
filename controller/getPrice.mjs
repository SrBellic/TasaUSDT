import { scrap } from '../utils/scrap.mjs';
import jsonWritter from '../utils/jsonWritter.mjs';
import jsonReader from '../utils/jsonReader.mjs';

const file = 'priceLogs.json';

export async function getPrice() {
	const dataFile = await jsonReader(file); //Lectura del archivo JSON con los resultados del scrap

	const lastData = dataFile.at(-1);

	if (lastData) {
		const [day, month, year] = lastData.fecha.split('-').map(Number);
		const [hours, minutes, seconds] = lastData.hora.split(':').map(Number);

		const lastDate = new Date(year, month - 1, day, hours, minutes, seconds);
		const now = new Date();

		const diffMs = now - lastDate; // Diferencia en milisegundos
		const diffS = diffMs / 10000;
		const diffMin = diffMs / 1000 / 60; // Convertir a minutos

		if (diffMin < 5) {
			// ⏳ Han pasado menos de 5 minutos, devolvemos último dato
			console.log(
				`Último scrap hace ${diffMin.toFixed(0)}:${diffS.toFixed(
					0
				)} minutos. Consulte pasados los 5 minutos.`
			);
			return lastData;
		}
	}

	const data = await scrap(); //Se realiza el scrap si han pasado más de 5 minutos

	const dataExist = dataFile.some(
		(item) => item.precio === data.precio && item.fecha === data.fecha
	);

	if (!dataExist) {
		dataFile.push(data);
		await jsonWritter(dataFile, file); //Escritura del nuevo json con todos los datos previos y la escritura del resultado más reciente
	}

	return data;
}

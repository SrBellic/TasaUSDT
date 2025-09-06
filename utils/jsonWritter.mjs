import fs from 'fs/promises';

export default async function jsonWritter(json, file) {
	await fs.writeFile(file, JSON.stringify(json, null, 2), (err) => {
		if (err) {
			console.error('Error al guardar el archivo:', err);
		} else {
			console.log(
				`objeto: ${JSON.stringify(json, null, 2)} añadido correctamente`
			);
		}
	});
}

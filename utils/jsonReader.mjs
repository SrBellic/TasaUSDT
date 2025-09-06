import fs from 'fs/promises';
import path from 'path';

export default async function jsonReader(file) {
	try {
		const filePath = path.resolve(`./${file}`);
		const contents = await fs.readFile(filePath, { encoding: 'utf8' });

		const data = JSON.parse(contents);

		return data;
	} catch (err) {
		console.error(err.message);
	}
}

import { chromium } from 'playwright';

export async function scrap() {
	const browser = await chromium.launch({ headless: true });
	const context = await browser.newContext();

	const page = await context.newPage();
	await page.goto('https://p2p.binance.com/trade/all-payments/USDT?fiat=VES');

	// Espera a que haya al menos un precio visible
	await page.waitForSelector(
		'td[aria-colindex="2"] .headline5.text-primaryText',
		{ timeout: 15000 }
	);

	const precios = await page.$$eval(
		//Retorna un Array de precios
		'tr[role="row"]',
		(rows) =>
			rows
				.map((row) => {
					const date = new Date();
					const day = date.getDate();
					const month = date.getMonth() + 1;
					const year = date.getFullYear();
					const hour = date.getHours();
					const minutes = date.getMinutes();
					const seconds = date.getSeconds();

					const precioCell = row.querySelector(
						'td[aria-colindex="2"] .headline5.text-primaryText'
					);
					const currency = row.querySelector('.subtitle6')?.textContent?.trim();
					return precioCell
						? {
								precio: parseFloat(
									precioCell.textContent.replace(',', '')
								).toFixed(2),
								moneda: currency,
								fecha: `${day}-${month}-${year}`,
								hora: `${hour}:${minutes}:${seconds}`,
						  } //`${currency} ${precioCell.textContent.trim()}`
						: null;
				})
				.filter(Boolean)
	);

	const lowPrice = precios.reduce((min, obj) =>
		obj.precio < min.precio ? obj : min
	);

	await browser.close();

	return lowPrice;
}

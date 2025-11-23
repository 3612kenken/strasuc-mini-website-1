// Fetch medal tally and render into #medal-tally-list

const API_URL = 'https://sport-festival-mu.vercel.app/api/v1/medals/tally';

function createMedalBlock(item) {
	// create container
	const container = document.createElement('div');
	container.className = 'medal-main-container';

	// university header
	const uni = document.createElement('div');
	uni.className = 'medal-tally-university';

	// fallback logo — adjust path if you have per-university logos
	const img = document.createElement('img');
	img.src = './src/medal-tally-img/marsulogo.png';
	img.alt = item.university_acronym || item.university_name || 'university logo';
	uni.appendChild(img);

	const name = document.createElement('span');
	name.className = 'uni-name';
	name.textContent = item.university_name || item.university_acronym || 'Unknown University';
	uni.appendChild(name);

	container.appendChild(uni);

	// medals content
	const content = document.createElement('div');
	content.className = 'medal-tally-content';

	const ul = document.createElement('ul');

	// helper to create a li for a medal
	const makeLi = (iconPath, label, value) => {
		const li = document.createElement('li');
		if (iconPath) {
			const i = document.createElement('img');
			i.className = 'medal-icon';
			i.src = iconPath;
			i.alt = label;
			li.appendChild(i);
		}
		const spanLabel = document.createElement('span');
		spanLabel.className = label.toLowerCase();
		spanLabel.textContent = label;
		li.appendChild(spanLabel);

		const spanValue = document.createElement('span');
		spanValue.textContent = value ?? '0';
		li.appendChild(spanValue);
		return li;
	};

	ul.appendChild(makeLi('./src/medal-tally-img/gold.png', 'Gold', item.gold));
	ul.appendChild(makeLi('./src/medal-tally-img/silver.png', 'Silver', item.silver));
	ul.appendChild(makeLi('./src/medal-tally-img/bronze.png', 'Bronze', item.bronze));
	// total row (no icon)
	const totalLi = document.createElement('li');
	const totalLabel = document.createElement('span');
	totalLabel.className = 'total';
	totalLabel.textContent = 'Total';
	totalLi.appendChild(totalLabel);
	const totalValue = document.createElement('span');
	totalValue.textContent = item.total ?? String(Number(item.gold || 0) + Number(item.silver || 0) + Number(item.bronze || 0));
	totalLi.appendChild(totalValue);
	ul.appendChild(totalLi);

	content.appendChild(ul);
	container.appendChild(content);

	return container;
}

async function loadMedalTally() {
	const target = document.getElementById('medal-tally-list');
	if (!target) return;

	const loading = document.getElementById('medal-loading');

	try {
		const res = await fetch(API_URL);
		if (!res.ok) throw new Error(`HTTP ${res.status}`);
		const data = await res.json();

		// clear loading
		target.innerHTML = '';

		if (!Array.isArray(data) || data.length === 0) {
			target.textContent = 'No medal data available.';
			return;
		}

		// render each university
		data.forEach(item => {
			target.appendChild(createMedalBlock(item));
		});
	} catch (err) {
		console.error('Failed to load medal tally', err);
		if (loading) loading.textContent = 'Failed to load medal tally.';
		else target.textContent = 'Failed to load medal tally.';
	}
}

// run on module load
document.addEventListener('DOMContentLoaded', loadMedalTally);

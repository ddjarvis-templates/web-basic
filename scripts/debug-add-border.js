function rand (min = 0, max = 1) { return Math.floor(Math.random() * (max-min+1)) + min; }

const getColor = () => {
	let h = rand(0,360);
	let c = rand(12,20) / 20;
	let l;
	switch (true) {
		case ((h >= 50) && (h <= 70)):
			l = rand(25, 35) / 100;
			break;
		case ((h >= 200) && (h <= 260)):
			l = rand(35, 45) / 100;
			break;
		case ((h >= 340) && (h <= 360)):
			l = rand(30, 40) / 100;
			break;
		case ((h >= 0) && (h <= 20)):
			l = rand(30, 40) / 100;
			break;
		
		default:
			l = rand(25, 35) / 100;
	}
	return `oklch(${l} ${c} ${h})`;
}
const cb = (elem, depth) => {
	const baseWidth = 4
	let borderWidth = `${baseWidth - (depth*0.3)}`
	let color = getColor();
	elem.style.border = `${borderWidth}px solid ${color}`;
}
parseElements({callback: cb});


function parseElements(options = {}) {
	const { trail, elem, depth, callback } = {
		trail: [],
		elem: document.body,
		depth: 0,
		callback: () => {},
		...options
	};
	
	const checkType = (elem) => { return elem.children.length > 0 ? 'Parent' : 'Leaf'; }
	
	const path = trail.join(' » ') || '*';
	const name = elem.tagName.toLowerCase();
	const children = Array.from(elem.children);
	const type = depth == 0 ? 'Root' : checkType(elem);

	callback(elem, depth);
	
	const text = [
		`Depth: ${depth} (${path})`,
		`Element: ${name} (${type} Node)`,
	];
	// callback({path, depth, type, name, children});
	if(children.length > 0) {
		text.push(`Children: ${children.length}`);
		children.map(el => {
			let elName = el.tagName.toLowerCase();
			let elType = checkType(el);
			text.push(` - ${elName} (${elType} Node)`);
		});
	}
	console.log(text.join('\n'));
	
	children.forEach(el => {
		parseElements({
			trail: [...trail, name],
			elem: el,
			depth: depth + 1,
			callback
		});
	});
}
const CONSTANTS = {
	ISMOBILE: window.navigator.userAgent.match(/Android/i) || window.navigator.userAgent.match(/webOS/i) || window.navigator.userAgent.match(/iPhone/i) || window.navigator.userAgent.match(/iPad/i) || window.navigator.userAgent.match(/iPod/i) || window.navigator.userAgent.match(/BlackBerry/i) || window.navigator.userAgent.match(/Windows Phone/i) || window.navigator.userAgent.match(/IEMobile/i) || window.navigator.userAgent.match(/Opera Mini/i)
};

let globals = {
	fonts: {
		julia: null,
		alatsi: null,
		monofonto: null
	},
	sequences: [],
	sequencesFileId: "seqs",
	tree: null,
	treeFileId: "tree"
};

async function setup() {
	createCanvas(windowWidth, windowHeight);
	smooth();
	frameRate(60);
	rectMode(CENTER);
	ellipseMode(CENTER);
	angleMode(DEGREES);

	globals.fonts.julia = await loadFont("assets/fonts/JuliaMonoRegular.ttf");
	globals.fonts.alatsi = await loadFont("assets/fonts/AlatsiRegular.ttf");
	globals.fonts.monofonto = await loadFont("assets/fonts/Monofonto.otf");
}

function draw() {
	background(255);
	fill(0);
	stroke(0);
	textFont(globals.fonts.monofonto);
	textSize(100);
	text('hi', width/2-50, height/2+50);
}

function windowResized() {
	resizeCanvas(windowWidth, windowHeight);
}

function loadFile(e, onload) {
	const file = e.target.files[0];
	if (!file) return;
	const reader = new FileReader();
	reader.onload = onload;
	reader.readAsText(file);
}
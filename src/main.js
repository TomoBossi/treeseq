let constants = {
	isMobile: window.navigator.userAgent.match(/Android/i) || window.navigator.userAgent.match(/webOS/i) || window.navigator.userAgent.match(/iPhone/i) || window.navigator.userAgent.match(/iPad/i) || window.navigator.userAgent.match(/iPod/i) || window.navigator.userAgent.match(/BlackBerry/i) || window.navigator.userAgent.match(/Windows Phone/i) || window.navigator.userAgent.match(/IEMobile/i) || window.navigator.userAgent.match(/Opera Mini/i),
	fonts: {
		julia: null,
		alatsi: null,
		monofonto: null
	},
	colors: {
		bg: null
	}
};

let globals = {
	sequencesFileId: "seqs",
	treeFileId: "tree",
	sequences: [],
	tree: null
};

async function setup() {
	createCanvas(windowWidth, windowHeight);
	frameRate(60);
	smooth();

	rectMode(CENTER);
	ellipseMode(CENTER);
	angleMode(DEGREES);

	constants.fonts.julia = await loadFont("assets/fonts/JuliaMonoRegular.ttf");
	constants.fonts.alatsi = await loadFont("assets/fonts/AlatsiRegular.ttf");
	constants.fonts.monofonto = await loadFont("assets/fonts/Monofonto.otf");

	constants.colors.bg = color(30)
}

function draw() {
	background(constants.colors.bg);
}

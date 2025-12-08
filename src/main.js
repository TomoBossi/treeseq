async function setup() {
	createCanvas(windowWidth, windowHeight);
	frameRate(60);
	smooth();
	constants.fonts.julia = await loadFont("assets/fonts/JuliaMonoRegular.ttf");
	constants.fonts.alatsi = await loadFont("assets/fonts/AlatsiRegular.ttf");
	constants.fonts.monofonto = await loadFont("assets/fonts/Monofonto.otf");
	initLoader(globals.gui.buttons.loadSeqs, loadSeqs);
	initLoader(globals.gui.buttons.loadTree, loadTree);
}

function draw() {
	cursor(globals.gui.cursor);
	resetCursor();
	background(constants.colors.bg);
	drawButtons();
}

function drawButtons() {
	drawButton(globals.gui.buttons.loadSeqs);
	drawButton(globals.gui.buttons.loadTree);
}

function drawButton(button) {
	strokeWeight(1);
	if (button.enabled) {
		fill(constants.colors.button.fill);
		stroke(constants.colors.button.stroke);
		if (mouseIn(button.pos, button.size)) {
			fill(constants.colors.button.fillHover);
			stroke(constants.colors.button.strokeHover);
		}
	} else {
		fill(constants.colors.button.fillDisabled);
		stroke(constants.colors.button.strokeDisabled);
	}
	rect(button.pos.x, button.pos.y, button.size.x, button.size.y);
	noStroke();
	textFont(constants.fonts.julia);
	textSize(button.size.y/1.75);
	if (button.enabled) {
		fill(constants.colors.button.fontFill);
	} else {
		fill(constants.colors.button.fontFillDisabled);
	}
	text(button.label, button.pos.x + 5, button.pos.y + button.size.y/1.375)
	fill(constants.colors.button.fontFillDisabled);
	text(button.filename, button.pos.x + button.size.x + 5, button.pos.y + button.size.y/1.375)
}

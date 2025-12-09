p5.disableFriendlyErrors = true;
document.addEventListener("contextmenu", (e) => e.preventDefault());

async function setup() {
	createCanvas(windowWidth, windowHeight);
	frameRate(globals.fps);
	globals.gui.fonts.julia = await loadFont("assets/fonts/JuliaMonoRegular.ttf");
	globals.gui.fonts.alatsi = await loadFont("assets/fonts/AlatsiRegular.ttf");
	globals.gui.fonts.monofonto = await loadFont("assets/fonts/Monofonto.otf");
	setupFileInputButton(globals.gui.buttons.fileInput.loadSeqs, loadSeqs);
	setupFileInputButton(globals.gui.buttons.fileInput.loadTree, loadTree);
}

function draw() {
	cursor(globals.gui.cursor);
	resetCursor();
	updatePan();
	background(globals.gui.colors.bg);
	if (globals.tree) drawTree(globals.tree.root, {x: 0.1*width+globals.gui.nav.pan.pos.x, y: height/2+globals.gui.nav.pan.pos.y});
	drawButtons();
	drawFps();
	if (frameCount%60 === 0) globals.fps = frameRate();
}

function windowResized() {
	resizeCanvas(windowWidth, windowHeight);
}

function drawTree(node, pos) {
	stroke(255);
	strokeWeight(1);
	const scale = globals.gui.tree.yScale*globals.gui.tree.leafSeparation;
	if (node.childEdges.length > 0) {
		const y1 = pos.y - (node.position - node.childEdges[0].node.position)*scale;
		const y2 = pos.y + (node.childEdges[node.childEdges.length - 1].node.position - node.position)*scale;
		line(pos.x, y1, pos.x, y2);
		for (let edge of node.childEdges) {
			const childY = pos.y - (node.position - edge.node.position)*scale;
			const childX = pos.x + edge.length*globals.gui.tree.xScale;
			stroke(globals.gui.colors.bg + (255-globals.gui.colors.bg)*edge.support)
			line(pos.x, childY, childX, childY);
			drawTree(edge.node, {x: childX, y: childY});
		}
	}
}

function drawButtons() {
	drawFileInputButton(globals.gui.buttons.fileInput.loadSeqs);
	drawFileInputButton(globals.gui.buttons.fileInput.loadTree);
	drawButton(globals.gui.buttons.interaction.recenter);
}

function drawFileInputButton(button) {
	drawButton(button);
	fill(globals.gui.colors.button.fontFillDisabled);
	text(button.filename, button.pos.x + button.size.x + 5, button.pos.y + button.size.y/1.375);
}

function drawButton(button) {
	strokeWeight(1);
	textAlign(LEFT);
	textFont(globals.gui.fonts.julia);
	textSize(button.size.y/1.75);
	if (button.enabled) {
		fill(globals.gui.colors.button.fill);
		stroke(globals.gui.colors.button.stroke);
		if (mouseIn(button.pos, button.size)) {
			fill(globals.gui.colors.button.fillHover);
			stroke(globals.gui.colors.button.strokeHover);
			cursor(HAND);
		}
	} else {
		fill(globals.gui.colors.button.fillDisabled);
		stroke(globals.gui.colors.button.strokeDisabled);
	}
	rect(button.pos.x, button.pos.y, button.size.x, button.size.y);
	noStroke();
	if (button.enabled) {
		fill(globals.gui.colors.button.fontFill);
	} else {
		fill(globals.gui.colors.button.fontFillDisabled);
	}
	text(button.label, button.pos.x + 5, button.pos.y + button.size.y/1.375);
}

function drawFps() {
	fill(100);
	noStroke();
	textSize(12);
	textAlign(RIGHT);
	textFont(globals.gui.fonts.julia);
	text(`FPS: ${round(globals.fps)}`, width - 10, 20)
}

function updatePan() {
	if (globals.tree) {
		if (keyIsDown(UP_ARROW) || keyIsDown("w")) {
			globals.gui.nav.pan.pos.y += globals.gui.nav.pan.kbSpeed;
		}
		if (keyIsDown(LEFT_ARROW) || keyIsDown("a")) {
			globals.gui.nav.pan.pos.x += globals.gui.nav.pan.kbSpeed;
		}
		if (keyIsDown(DOWN_ARROW) || keyIsDown("s")) {
			globals.gui.nav.pan.pos.y -= globals.gui.nav.pan.kbSpeed;
		}
		if (keyIsDown(RIGHT_ARROW) || keyIsDown("d")) {
			globals.gui.nav.pan.pos.x -= globals.gui.nav.pan.kbSpeed;
		}
		if (mouseIsPressed && mouseButton.right) {
			globals.gui.nav.pan.pos.x += mouseX - pmouseX;
			globals.gui.nav.pan.pos.y += mouseY - pmouseY;
		}
		globals.gui.buttons.interaction.recenter.enabled = globals.gui.nav.pan.pos.x !== 0 || globals.gui.nav.pan.pos.y !== 0;
	}
}

function mousePressed() {
	for (let button of Object.values(globals.gui.buttons.interaction)) {
		if (mouseIn(button.pos, button.size)) {
			button.handler();
		}
	}
}

function keyPressed() {
	for (let button of Object.values(globals.gui.buttons.interaction)) {
		if (key === button.shortcut) {
			button.handler();
		}
	}
}
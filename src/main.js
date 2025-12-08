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
	if (globals.tree) {
		drawTree(globals.tree.root, {x: 0.1*width, y: height/2});
	}
	drawButtons();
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
			stroke(constants.colors.bg + (255-constants.colors.bg)*edge.support)
			line(pos.x, childY, childX, childY);
			drawTree(edge.node, {x: childX, y: childY});
		}
	} else {
		ellipse(pos.x, pos.y, 10*globals.gui.tree.yScale, 10*globals.gui.tree.yScale);
	}
}

function drawButtons() {
	drawButton(globals.gui.buttons.loadSeqs);
	drawButton(globals.gui.buttons.loadTree);
}

function drawButton(button) {
	strokeWeight(1);
	textAlign(LEFT);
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

p5.disableFriendlyErrors = true;
document.addEventListener("keydown", (e) => e.ctrlKey && e.preventDefault(), {passive: false});
document.addEventListener("contextmenu", (e) => e.preventDefault(), {passive: false});
document.addEventListener("wheel", (e) => e.preventDefault(), {passive: false});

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
	updateZoom();
	updateXScale();
	background(globals.gui.colors.bg);
	drawTree();
	drawButtons();
	drawFps();
	if (frameCount%60 === 0) globals.fps = frameRate();
}

function windowResized() {
	resizeCanvas(windowWidth, windowHeight);
}

function drawTree() {
	if (globals.tree) {
		const x = width/2 + globals.gui.nav.pan.pos.x*globals.gui.nav.zoom;
		const y = height/2 + globals.gui.nav.pan.pos.y*globals.gui.nav.zoom;
		drawSubTree(globals.tree.root, {x, y});
	}
}

function drawSubTree(node, pos) {
	stroke(255);
	strokeWeight(1);
	const scale = globals.gui.nav.zoom*globals.gui.tree.yScale*globals.gui.tree.yAbs;
	if (node.isRoot()) {
		pos.y += scale*(node.position - node.size()/2);
	}
	if (node.childEdges.length > 0) {
		const y1 = pos.y - (node.position - node.childEdges[0].node.position)*scale;
		const y2 = pos.y + (node.childEdges[node.childEdges.length - 1].node.position - node.position)*scale;
		line(pos.x, y1, pos.x, y2);
		for (let edge of node.childEdges) {
			const childY = pos.y - (node.position - edge.node.position)*scale;
			const childX = pos.x + edge.length*globals.gui.nav.zoom*globals.gui.tree.xScale;
			stroke(globals.gui.colors.bg + (255-globals.gui.colors.bg)*edge.support);
			line(pos.x, childY, childX, childY);
			drawSubTree(edge.node, {x: childX, y: childY});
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
	textAlign(LEFT);
	textFont(globals.gui.fonts.julia);
	const y = globals.gui.buttons.interaction.recenter.pos.y + globals.gui.buttons.interaction.recenter.size.y + 20;
	text(`FPS: ${round(globals.fps)}`, 10, y);
}

function updatePan() {
	if (globals.tree) {
		if (keyIsDown(UP_ARROW) || keyIsDown("w")) {
			globals.gui.nav.pan.pos.y += globals.gui.nav.pan.kbSpeed/globals.gui.nav.zoom;
		}
		if (keyIsDown(LEFT_ARROW) || keyIsDown("a")) {
			globals.gui.nav.pan.pos.x += globals.gui.nav.pan.kbSpeed/globals.gui.nav.zoom;
		}
		if (keyIsDown(DOWN_ARROW) || keyIsDown("s")) {
			globals.gui.nav.pan.pos.y -= globals.gui.nav.pan.kbSpeed/globals.gui.nav.zoom;
		}
		if (keyIsDown(RIGHT_ARROW) || keyIsDown("d")) {
			globals.gui.nav.pan.pos.x -= globals.gui.nav.pan.kbSpeed/globals.gui.nav.zoom;
		}
		if (mouseIsPressed && mouseButton.right) {
			cursor("grab")
			globals.gui.nav.pan.pos.x += (mouseX - pmouseX)/globals.gui.nav.zoom;
			globals.gui.nav.pan.pos.y += (mouseY - pmouseY)/globals.gui.nav.zoom;
		}
		globals.gui.buttons.interaction.recenter.enabled ||= (
			globals.gui.nav.pan.pos.x !== globals.gui.nav.pan.reference.x || 
			globals.gui.nav.pan.pos.y !== globals.gui.nav.pan.reference.y
		);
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

function updateZoom() {
	if (globals.tree && !keyIsDown(CONTROL)) {
		if (keyIsDown("+")) {
			globals.gui.nav.zoom *= 1.04;
		}
		if (keyIsDown("-")) {
			globals.gui.nav.zoom *= 0.96;
		}
		if (mouseIsPressed && mouseButton.center) {
			cursor(mouseY-pmouseY < 0 ? "zoom-in" : "zoom-out");
			globals.gui.nav.zoom -= 2*globals.gui.nav.zoom*(mouseY-pmouseY)/height;
		}
		globals.gui.buttons.interaction.recenter.enabled ||= globals.gui.nav.zoom !== 1.0;
	}
}

function updateXScale() {
	if (globals.tree && keyIsDown(CONTROL)) {
		if (keyIsDown("+")) {
			globals.gui.tree.xScale *= 1 + 0.04/globals.gui.nav.zoom;
		}
		if (keyIsDown("-")) {
			globals.gui.tree.xScale *= 1 - 0.04/globals.gui.nav.zoom;
		}
		if (mouseIsPressed && mouseButton.center) {
			cursor(mouseY-pmouseY < 0 ? "zoom-in" : "zoom-out");
			globals.gui.tree.xScale -= 2*globals.gui.tree.xScale*(mouseY-pmouseY)/height/globals.gui.nav.zoom;
		}
		globals.gui.buttons.interaction.recenter.enabled ||= globals.gui.tree.xScale !== globals.gui.tree.xScaleReference;
	}
}

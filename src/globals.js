let globals = {
	sequencesFileId: "seqs",
	treeFileId: "tree",
	sequences: [],
	tree: null,
	fps: 60,
	gui: {
		cursor: "default",
		nav: {
			pan: {
				pos: {
					x: 0,
					y: 0
				},
				reference: {
					x: 0,
					y: 0
				},
				kbSpeed: 10
			},
			zoom: 1.0
		},
		tree: {
			leafSeparation: 20,
			xScale: 1,
			yScale: 1,
			xScaleReference: 1
		},
		buttons: {
			fileInput: {
				loadSeqs: {
					label: "1.Load FASTA Alignment",
					input: null,
					filename: "",
					pos: {x: 10, y: 10},
					size: {x: 160, y: 20},
					accept: ".fasta, .fas, .fa, .aln, .txt",
					enabled: true
				},
				loadTree: {
					label: "2.Load Newick Tree",
					input: null,
					filename: "",
					pos: {x: 10, y: 40},
					size: {x: 160, y: 20},
					accept: ".newick, .nwk, .tree, .txt",
					enabled: false
				}
			},
			interaction: {
				recenter: {
					label: "Recenter(R)",
					shortcut: "r",
					handler: recenter,
					pos: {x: 10, y: 70},
					size: {x: 160, y: 20},
					enabled: false
				}
			},
		},
		fonts: {
			julia: null,
			alatsi: null,
			monofonto: null
		},
		colors: {
			bg: 20,
			button: {
				fill: [60],
				fillHover: [100],
				fillDisabled: [40],
				stroke: [100],
				strokeHover: [200],
				strokeDisabled: [90],
				fontFill: [230],
				fontFillDisabled: [150]
			}
		},
		isMobile: window.navigator.userAgent.match(/Android/i) || window.navigator.userAgent.match(/webOS/i) || window.navigator.userAgent.match(/iPhone/i) || window.navigator.userAgent.match(/iPad/i) || window.navigator.userAgent.match(/iPod/i) || window.navigator.userAgent.match(/BlackBerry/i) || window.navigator.userAgent.match(/Windows Phone/i) || window.navigator.userAgent.match(/IEMobile/i) || window.navigator.userAgent.match(/Opera Mini/i), 
	}
};

function loadFile(file, onload) {
	const reader = new FileReader();
	reader.onload = onload;
	reader.readAsText(file.file);
}

function setupFileInputButton(button, handler) {
	let input = createFileInput(handler);
	input.elt.accept = button.accept;
	input.elt.style.opacity = 0;
	input.elt.style.pointerEvents = "auto";
	input.elt.style.cursor = "pointer";
	input.elt.hidden = !button.enabled;
	input.size(button.size.x, button.size.y);
	input.position(button.pos.x, button.pos.y);
	button.input = input;
}

function mouseIn(pos, size, mode="CORNER") {
	switch (mode) {
		case "CORNER":
			return (
				mouseX > pos.x && 
				mouseX < pos.x + size.x &&
				mouseY > pos.y &&
				mouseY < pos.y + size.y
			);
		default:
			return false;
	}
}

function resetCursor() {
	globals.gui.cursor = "default";
}

function recenter() {
	globals.gui.nav.zoom = 1.0;
	globals.gui.nav.pan.reference.x = -width/2;
	globals.gui.nav.pan.reference.y = 0;
	globals.gui.nav.pan.pos.x = globals.gui.nav.pan.reference.x;
	globals.gui.nav.pan.pos.y = globals.gui.nav.pan.reference.y;
	globals.gui.buttons.interaction.recenter.enabled = false;
	resetTreeScale();
}
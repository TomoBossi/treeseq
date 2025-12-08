class Sequence {
	constructor(header, alignment) {
		this.header = header;
		this.alignment = alignment;
		this.sequence = alignment.replace(/[-\n]/g, "")
	}

	headerStartsWith(substring) {
		return this.header.startsWith(substring)
	}
}

function loadSeqs(file) {
	loadFile(file, (e) => {
		globals.sequences = [];
		const content = e.target.result;
		const entries = content.split(">");
		for (let entry of entries) {
			if (!entry.trim()) continue;
			const lines = entry.split(/\r?\n/);
			const header = lines[0];
			const alignment = lines.slice(1).join("");
			globals.sequences.push(new Sequence(header, alignment));
			globals.gui.buttons.loadSeqs.filename = file.name;
			globals.gui.buttons.loadTree.enabled = true;
			globals.gui.buttons.loadTree.input.elt.hidden = false;
		}
		console.log("loaded sequences:", globals.sequences.length);
	});
}

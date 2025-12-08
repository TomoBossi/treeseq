document.getElementById(globals.sequencesFileId).addEventListener("change", loadSeqs);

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

function loadSeqs(e) {
	loadFile(e, (e) => {
		globals.sequences = [];
		const content = e.target.result;
		const entries = content.split(">");
		for (let entry of entries) {
			if (!entry.trim()) continue;
			const lines = entry.split(/\r?\n/);
			const header = lines[0];
			const alignment = lines.slice(1).join("");
			globals.sequences.push(new Sequence(header, alignment));
		}
		console.log("loaded sequences:", globals.sequences.length);
	});
}
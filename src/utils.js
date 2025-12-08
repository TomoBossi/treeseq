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
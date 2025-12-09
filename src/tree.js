class Node {
	constructor(label, length, childEdges=[], parentEdge=null) {
		this.label = label;
		this.length = length;
		this.childEdges = childEdges;
		this.parentEdge = parentEdge;
		this.position = undefined;
	}

	isRoot() {
		return this.parentEdge === null;
	}

	isLeaf() {
		return this.childEdges.length === 0
	}

	size() {
		if (this.childEdges.length > 0) {
			return this.childEdges.reduce((acc, edge) => acc + edge.node.size(), 0);
		}
		return 1;
	}

	maxEdgeLength() {
		if (this.childEdges.length > 0) {
			return this.childEdges.reduce((acc, edge) => max(acc, edge.length + edge.node.maxEdgeLength()), 0);
		}
		return 0;
	}

	lengthToRoot() {
		if (!this.isRoot()) {
			return this.parentEdge.length + this.parentEdge.node.lengthToRoot();
		}
		return 0;
	}
}

class Edge {
	constructor(node, length, support=1.) {
		this.node = node;
		this.length = length;
		this.support = support;
	}
}

class Tree {
	constructor(root) {
		root.parentEdge = null;
		this.root = root;
	}

	static fromNewick(nwk) { // (A:0.1,B:0.2,(C:0.3,D:0.4):0.5); distances and leaf names
		function skipWhitespace() {
			while (i < nwk.length && [" ", "\n", "\r", "\t"].includes(nwk[i])) i++;
		}
	
		function readUntilSymbol() {
			let start = i;
			while (i < nwk.length && ![":", ",", ")", ";"].includes(nwk[i])) i++;
			return nwk.slice(start, i).trim();
		}
	
		function parseMetadata() {
			skipWhitespace();
			let support = 1.0;
			let length = null;
			let label = readUntilSymbol();
			if (nwk[i] === ":") {
				i++;
				length = parseFloat(readUntilSymbol());
			}
			if (label && !isNaN(parseFloat(label))) {
				support = parseFloat(label);
				label = null;
			}
			return {support, length, label};
		}
	
		function parseSubtree() {
			skipWhitespace();
			const node = new Node;
			if (nwk[i] === '(') {
				while (nwk[i] !== ')') {
					i++;
					let childEdge = parseSubtree();
					childEdge.node.parentEdge = new Edge(node, childEdge.length, childEdge.support);
					node.childEdges.push(childEdge);
					skipWhitespace();
				}
				i++;
			}
			const {support, length, label} = parseMetadata();
			if (label) {
				node.label = label;
				for (let seq of globals.sequences) {
					if (seq.headerStartsWith(label)) {
						node.label = seq.header;
						node.length = seq;
						break;
					}
				}
				node.position = position;
				position++;
			} else {
				const firstChildPosition = node.childEdges[0].node.position;
				node.position = firstChildPosition + node.childEdges.reduce((acc, edge) => acc + edge.node.position-firstChildPosition, 0)/node.childEdges.length;
			}
			return new Edge(node, length, support || 1.0);
		}
	
		let i = 0;
		let position = 0;
		return new Tree(parseSubtree().node);
	}
}

function loadTree(file) {
	loadFile(file, (e) => {
		globals.tree = Tree.fromNewick(e.target.result);
		globals.gui.buttons.fileInput.loadTree.filename = file.name;
		recenter();
	});
}

function resetTreeScale() {
	const maxHeight = 0.7*height;
	const realScale = globals.tree.root.size()*globals.gui.tree.leafSeparation;
	globals.gui.tree.yScale = realScale > maxHeight ? maxHeight/realScale : 1;
	globals.gui.tree.xScaleReference = 0.9*width/globals.tree.root.maxEdgeLength();
	globals.gui.tree.xScale = globals.gui.tree.xScaleReference;
	globals.gui.nav.pan.reference.x = -width/2;
	globals.gui.nav.pan.reference.y = 0;
}

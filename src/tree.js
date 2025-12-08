document.getElementById(globals.treeFileId).addEventListener("change", loadTree);

class Node {
	constructor(label, value, edges=[], isRoot=false) {
		this.label = label;
		this.value = value;
		this.edges = edges;
		this.isRoot = false;
	}

	isLeaf() {
		return this.edges.length === 0
	}
}

class Edge {
	constructor(node, value, support=1.) {
		this.node = node;
		this.value = value;
		this.support = support;
	}
}

class Tree {
	constructor(root) {
		root.isRoot = true;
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
					node.edges.push(parseSubtree());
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
						node.value = seq;
						break;
					}
				}
			}
			return new Edge(node, length, support || 1.0);
		}
	
		let i = 0;
		return new Tree(parseSubtree().node);
	}
}

function loadTree(e) {
	loadFile(e, (e) => {
		globals.tree = Tree.fromNewick(e.target.result);
		console.log("loaded tree");
	});
}
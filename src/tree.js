class Node {
	constructor(label, value) {
		this.label = label;
		this.value = value;
		this.edges = [];
	}
	isLeaf() {
		return length(this.edges) === 0
	}
}

class Edge {
	constructor(value, node) {
		this.value = value;
		this.node = node;
	}
}

class Tree {
	constructor(root) {
		this.root = root;
	}
}
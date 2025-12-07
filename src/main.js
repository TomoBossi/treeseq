const CONSTANTS = {
	ISMOBILE: window.navigator.userAgent.match(/Android/i) || window.navigator.userAgent.match(/webOS/i) || window.navigator.userAgent.match(/iPhone/i) || window.navigator.userAgent.match(/iPad/i) || window.navigator.userAgent.match(/iPod/i) || window.navigator.userAgent.match(/BlackBerry/i) || window.navigator.userAgent.match(/Windows Phone/i) || window.navigator.userAgent.match(/IEMobile/i) || window.navigator.userAgent.match(/Opera Mini/i)
};

let GLOBALS = {
	FONTS: {
		julia: null,
		alatsi: null,
		monofonto: null
	}
};

async function setup() {
  createCanvas(windowWidth, windowHeight);
  smooth();
  frameRate(60);
  rectMode(CENTER);
  ellipseMode(CENTER);
  angleMode(DEGREES);

  GLOBALS.FONTS.julia = await loadFont("assets/fonts/JuliaMonoRegular.ttf");
  GLOBALS.FONTS.alatsi = await loadFont("assets/fonts/AlatsiRegular.ttf");
  GLOBALS.FONTS.monofonto = await loadFont("assets/fonts/Monofonto.otf");
}

function draw() {
  background(255);
  fill(0);
  stroke(0);
  textFont(GLOBALS.FONTS.monofonto);
  textSize(100);
  text('hi', width/2-50, height/2+50);
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}

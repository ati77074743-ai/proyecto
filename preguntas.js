(function (cjs, an) {

var p; // shortcut to reference prototypes
var lib={};var ss={};var img={};
lib.ssMetadata = [
		{name:"preguntas_atlas_1", frames: [[0,514,626,351],[514,0,256,256],[0,0,512,512]]}
];


(lib.AnMovieClip = function(){
	this.actionFrames = [];
	this.ignorePause = false;
	this.gotoAndPlay = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndPlay.call(this,positionOrLabel);
	}
	this.play = function(){
		cjs.MovieClip.prototype.play.call(this);
	}
	this.gotoAndStop = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndStop.call(this,positionOrLabel);
	}
	this.stop = function(){
		cjs.MovieClip.prototype.stop.call(this);
	}
}).prototype = p = new cjs.MovieClip();
// symbols:



(lib.fondotecnologicoabstractosignointerrogacionconceptopreguntasfrecuentesrenderizacion3d_10892 = function() {
	this.initialize(ss["preguntas_atlas_1"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.icon_play = function() {
	this.initialize(ss["preguntas_atlas_1"]);
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.salida = function() {
	this.initialize(ss["preguntas_atlas_1"]);
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();
// helper functions:

function mc_symbol_clone() {
	var clone = this._cloneProps(new this.constructor(this.mode, this.startPosition, this.loop, this.reversed));
	clone.gotoAndStop(this.currentFrame);
	clone.paused = this.paused;
	clone.framerate = this.framerate;
	return clone;
}

function getMCSymbolPrototype(symbol, nominalBounds, frameBounds) {
	var prototype = cjs.extend(symbol, cjs.MovieClip);
	prototype.clone = mc_symbol_clone;
	prototype.nominalBounds = nominalBounds;
	prototype.frameBounds = frameBounds;
	return prototype;
	}


(lib.salir = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Capa_1
	this.instance = new lib.salida();
	this.instance.setTransform(0,0,0.1222,0.1226);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.salir, new cjs.Rectangle(0,0,62.6,62.8), null);


(lib.btn_play = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Capa_1
	this.instance = new lib.icon_play();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.btn_play, new cjs.Rectangle(0,0,256,256), null);


(lib.mc_answer = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {good:4,bad:8};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(12));

	// Capa_2
	this.txt_answer = new cjs.Text("<answer>", "bold 13px 'Verdana'");
	this.txt_answer.name = "txt_answer";
	this.txt_answer.lineHeight = 18;
	this.txt_answer.lineWidth = 302;
	this.txt_answer.parent = this;
	this.txt_answer.setTransform(18,7);

	this.timeline.addTween(cjs.Tween.get(this.txt_answer).wait(12));

	// Capa_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("A4PCgQhkAAAAhkIAAh3QAAhkBkAAMAwfAAAQBkAAAABkIAAB3QAABkhkAAg");
	this.shape.setTransform(165.2,16);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#33FF00").s().p("A4PCgQhkAAAAhkIAAh3QAAhkBkAAMAwfAAAQBkAAAABkIAAB3QAABkhkAAg");
	this.shape_1.setTransform(165.2,16);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FF6633").s().p("A4PCgQhkAAAAhkIAAh3QAAhkBkAAMAwfAAAQBkAAAABkIAAB3QAABkhkAAg");
	this.shape_2.setTransform(165.2,16);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape}]}).to({state:[{t:this.shape_1}]},4).to({state:[{t:this.shape_2}]},4).wait(4));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,330.4,32);


(lib.mc_over = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	this.isSingleFrame = false;
	// timeline functions:
	this.frame_0 = function() {
		if(this.isSingleFrame) {
			return;
		}
		if(this.totalFrames == 1) {
			this.isSingleFrame = true;
		}
		this.btn_play.on("click" , onRetry.bind(this));
		
		this.txt_amount.text = stage.SCORE;
		stage.SCORE = 0;
		
		function onRetry(e) {
			this.parent.changePage(new lib.mc_menu());
		}
		var _this = this;
		/*
		Al hacer clic en la instancia del símbolo especificada, se ejecuta una función.
		*/
		_this.btnSalir.on('click', function(){
		/*
		Carga la URL en una ventana nueva del navegador.
		*/
		window.open('index.html', '_self');
		});
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// botones
	this.btnSalir = new lib.salir();
	this.btnSalir.name = "btnSalir";
	this.btnSalir.setTransform(953.2,609.4,1,1,0,0,0,31.2,31.4);

	this.timeline.addTween(cjs.Tween.get(this.btnSalir).wait(1));

	// Capa_1
	this.txt_amount = new cjs.Text("10", "bold 40px 'Verdana'", "#FFFFFF");
	this.txt_amount.name = "txt_amount";
	this.txt_amount.lineHeight = 51;
	this.txt_amount.lineWidth = 315;
	this.txt_amount.parent = this;
	this.txt_amount.setTransform(722.35,189.2,0.7476,1.1359);

	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AgXCYIAAkvIAvAAIAAEvg");
	this.shape.setTransform(462.675,204.95);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("Ag7BgQgOgTAAgeQAAgYAHgPQAIgPANgIQANgJAUgEQASgEAVgBIAAgCQAAgSgKgHQgKgHgTAAQgLAAgOAHIgTAJIgEAAIAAg1IAZgHQAQgEARAAQAoAAASATQASASAAAnIAACVIgvAAIAAgXIgKAKQgFAGgFADQgHAFgHACQgHADgJAAQgVAAgPgUgAAGAKIgQAFQgHADgEAGQgEAHAAAKIABALQABAEADAEQADAEAEACQAFACAIAAQAHAAAHgEQAHgFAGgHIAAgtIgVADg");
	this.shape_1.setTransform(448.575,209.175);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AgWB+QgNgQAAgoIAAhmIgUAAIAAgwIAUAAIAAg+IAuAAIAAA+IAtAAIAAAwIgtAAIAABNIABAUQAAAJACAHQACAGAEAEQAFAEAJAAIAKgCIAIgEIAEAAIAAAwQgIADgIABQgJACgMAAQgbAAgOgRg");
	this.shape_2.setTransform(433.875,206.275);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("Ag6BVQgWgfAAg2QAAg1AWggQAVgfAlABQAngBAVAfQAVAgAAA1QAAA2gVAfQgWAggmAAQgmAAgUgggAgLhAQgGADgFAIQgDAIgDANQgDANAAAUQAAARACANQACANAFAJQAFAHAFAEQAGADAHAAQAGAAAGgDQAFgDAFgIQAEgIADgMQACgMAAgUQAAgTgCgNQgCgNgFgIQgEgIgGgDQgGgDgHgBQgFAAgGADg");
	this.shape_3.setTransform(418.5,209.2);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("AgYCRIAAjpIg9AAIAAg4ICrAAIAAA4Ig9AAIAADpg");
	this.shape_4.setTransform(400.05,205.6);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("Ag1BWQgYgdAAg3QAAg2AWggQAXgfAmAAQAkAAASAbQASAbAAAyIAAAZIhrAAQABAZAMAOQAMAOAXAAQAPgBAOgHQAOgJAIgJIAGAAIAAA4QgQAKgPAFQgOAEgRAAQgsAAgXgegAgTg8QgJAKgBAXIA8AAQAAgWgHgLQgHgMgPAAQgNAAgIAMg");
	this.shape_5.setTransform(372.725,209.15);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFFFF").s().p("AgfDAQgKgCgFgCIAAgyIADAAIAKADIAKACQAOAAAEgNQAFgMAAgbIAAiXIgbAAIAAgwIBKAAIAADfQAAAlgQAVQgPAUgXAAQgNAAgLgBgAgCiLIAAg1IAxAAIAAA1g");
	this.shape_6.setTransform(356.8,209.075);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#FFFFFF").s().p("Ag7BgQgOgTAAgeQAAgYAHgPQAIgPANgIQANgJAUgEQASgEAVgBIAAgCQAAgSgKgHQgKgHgTAAQgLAAgOAHIgTAJIgEAAIAAg1IAZgHQAQgEARAAQAoAAASATQASASAAAnIAACVIgvAAIAAgXIgKAKQgFAGgFADQgHAFgHACQgHADgJAAQgVAAgPgUgAAGAKIgQAFQgHADgEAGQgEAHAAAKIABALQABAEADAEQADAEAEACQAFACAIAAQAHAAAHgEQAHgFAGgHIAAgtIgVADg");
	this.shape_7.setTransform(343.375,209.175);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#FFFFFF").s().p("AgWB+QgNgQAAgoIAAhmIgUAAIAAgwIAUAAIAAg+IAuAAIAAA+IAtAAIAAAwIgtAAIAABNIABAUQAAAJACAHQACAGAEAEQAFAEAJAAIAKgCIAIgEIAEAAIAAAwQgIADgIABQgJACgMAAQgbAAgOgRg");
	this.shape_8.setTransform(328.725,206.275);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#FFFFFF").s().p("AAbBxIAAhtIgBgZQgBgOgCgGQgDgHgFgEQgFgDgJAAQgGAAgGADQgHADgIAHIAACbIgvAAIAAjbIAvAAIAAAZQANgPALgIQALgIAOAAQAYAAAOAVQANAVAAApIAACOg");
	this.shape_9.setTransform(313.025,208.875);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#FFFFFF").s().p("Ag8BcQgOgVAAgpIAAiOIAwAAIAABtIABAbQABALADAHQACAHAFAEQAFADAJAAQAFAAAIgDQAHgEAHgGIAAibIAwAAIAADbIgwAAIAAgYQgOAOgKAIQgKAIgPAAQgZAAgNgVg");
	this.shape_10.setTransform(293.65,209.475);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#FFFFFF").s().p("AhQCRIAAkhIBTAAQASAAANAEQANAFAKAKQAMALAGASQAGASAAAZQAAAUgEASQgFATgJAMQgMARgOAJQgOAJgWAAIgfAAIAABegAgegDIAPAAQANAAAHgDQAJgCAGgHQAEgGACgIQADgJAAgNQAAgMgFgJQgFgJgFgEQgIgEgHAAIgUgBIgJAAg");
	this.shape_11.setTransform(274.95,205.6);

	this.btn_play = new lib.btn_play();
	this.btn_play.name = "btn_play";
	this.btn_play.setTransform(632.1,435.65,0.414,0.414,180,0,0,0.1,0);
	new cjs.ButtonHelper(this.btn_play, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.btn_play},{t:this.shape_11},{t:this.shape_10},{t:this.shape_9},{t:this.shape_8},{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape},{t:this.txt_amount}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.mc_over, new cjs.Rectangle(263,178,721.6,462.79999999999995), null);


(lib.mc_menu = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	this.isSingleFrame = false;
	// timeline functions:
	this.frame_0 = function() {
		if(this.isSingleFrame) {
			return;
		}
		if(this.totalFrames == 1) {
			this.isSingleFrame = true;
		}
		this.btn_play.on("click", onPlay.bind(this));
		
		function onPlay(e) {
			this.parent.changePage(new lib.mc_game());
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// Capa_1
	this.btn_play = new lib.btn_play();
	this.btn_play.name = "btn_play";
	this.btn_play.setTransform(542.25,433.85,0.4141,0.4141,0,0,0,128,128);
	new cjs.ButtonHelper(this.btn_play, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.btn_play).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.mc_menu, new cjs.Rectangle(489.3,380.9,105.99999999999994,106), null);


(lib.mc_question = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {appear:0,out:24};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// timeline functions:
	this.frame_23 = function() {
		this.stop();
	}
	this.frame_34 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(23).call(this.frame_23).wait(11).call(this.frame_34).wait(1));

	// answer0
	this.answer0 = new lib.mc_answer();
	this.answer0.name = "answer0";
	this.answer0.setTransform(37.9,189.8,0.003,1,0,0,0,149.7,16);

	this.timeline.addTween(cjs.Tween.get(this.answer0).wait(1).to({regX:165.2},0).wait(23).to({alpha:0.9091},0).wait(1).to({alpha:0.8182},0).wait(1).to({alpha:0.7273},0).wait(1).to({alpha:0.6364},0).wait(1).to({alpha:0.5455},0).wait(1).to({alpha:0.4545},0).wait(1).to({alpha:0.3636},0).wait(1).to({alpha:0.2727},0).wait(1).to({alpha:0.1818},0).wait(1).to({alpha:0.0909},0).wait(1).to({alpha:0},0).wait(1));

	// answer1
	this.answer1 = new lib.mc_answer();
	this.answer1.name = "answer1";
	this.answer1.setTransform(202,241,1,1,0,0,0,165.2,16);
	this.answer1.alpha = 0;

	this.timeline.addTween(cjs.Tween.get(this.answer1).wait(1).to({alpha:0.0435},0).wait(1).to({alpha:0.087},0).wait(1).to({alpha:0.1304},0).wait(1).to({alpha:0.1739},0).wait(1).to({alpha:0.2174},0).wait(1).to({alpha:0.2609},0).wait(1).to({alpha:0.3043},0).wait(1).to({alpha:0.3478},0).wait(1).to({alpha:0.3913},0).wait(1).to({alpha:0.4348},0).wait(1).to({alpha:0.4783},0).wait(1).to({alpha:0.5217},0).wait(1).to({alpha:0.5652},0).wait(1).to({alpha:0.6087},0).wait(1).to({alpha:0.6522},0).wait(1).to({alpha:0.6957},0).wait(1).to({alpha:0.7391},0).wait(1).to({alpha:0.7826},0).wait(1).to({alpha:0.8261},0).wait(1).to({alpha:0.8696},0).wait(1).to({alpha:0.913},0).wait(1).to({alpha:0.9565},0).wait(1).to({alpha:1},0).wait(1).to({alpha:0.9091},0).wait(1).to({alpha:0.8182},0).wait(1).to({alpha:0.7273},0).wait(1).to({alpha:0.6364},0).wait(1).to({alpha:0.5455},0).wait(1).to({alpha:0.4545},0).wait(1).to({alpha:0.3636},0).wait(1).to({alpha:0.2727},0).wait(1).to({alpha:0.1818},0).wait(1).to({alpha:0.0909},0).wait(1).to({alpha:0},0).wait(1));

	// answer2
	this.answer2 = new lib.mc_answer();
	this.answer2.name = "answer2";
	this.answer2.setTransform(202,295,1,1,0,0,0,165.2,16);
	this.answer2.alpha = 0;

	this.timeline.addTween(cjs.Tween.get(this.answer2).wait(1).to({alpha:0.0435},0).wait(1).to({alpha:0.087},0).wait(1).to({alpha:0.1304},0).wait(1).to({alpha:0.1739},0).wait(1).to({alpha:0.2174},0).wait(1).to({alpha:0.2609},0).wait(1).to({alpha:0.3043},0).wait(1).to({alpha:0.3478},0).wait(1).to({alpha:0.3913},0).wait(1).to({alpha:0.4348},0).wait(1).to({alpha:0.4783},0).wait(1).to({alpha:0.5217},0).wait(1).to({alpha:0.5652},0).wait(1).to({alpha:0.6087},0).wait(1).to({alpha:0.6522},0).wait(1).to({alpha:0.6957},0).wait(1).to({alpha:0.7391},0).wait(1).to({alpha:0.7826},0).wait(1).to({alpha:0.8261},0).wait(1).to({alpha:0.8696},0).wait(1).to({alpha:0.913},0).wait(1).to({alpha:0.9565},0).wait(1).to({alpha:1},0).wait(1).to({alpha:0.9091},0).wait(1).to({alpha:0.8182},0).wait(1).to({alpha:0.7273},0).wait(1).to({alpha:0.6364},0).wait(1).to({alpha:0.5455},0).wait(1).to({alpha:0.4545},0).wait(1).to({alpha:0.3636},0).wait(1).to({alpha:0.2727},0).wait(1).to({alpha:0.1818},0).wait(1).to({alpha:0.0909},0).wait(1).to({alpha:0},0).wait(1));

	// question
	this.txt_question = new cjs.Text("<Question>", "bold 40px 'Verdana'", "#FFFFFF");
	this.txt_question.name = "txt_question";
	this.txt_question.lineHeight = 51;
	this.txt_question.lineWidth = 327;
	this.txt_question.parent = this;
	this.txt_question.setTransform(38.8,75.6);

	this.timeline.addTween(cjs.Tween.get(this.txt_question).to({_off:true},24).wait(11));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(36.8,73.6,331,237.4);


(lib.mc_game = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	this.isSingleFrame = false;
	// timeline functions:
	this.frame_0 = function() {
		if(this.isSingleFrame) {
			return;
		}
		if(this.totalFrames == 1) {
			this.isSingleFrame = true;
		}
		/* Se crear un arreglo llamado data que alberga 10 objetos que representan a las preguntas */
		var data = [ 
		  {question_text: "HTML se usa para…" ,
		   answer:"1" , answers: ["Dar estilo",
		                          "Estructurar contenido",
		                          "Programar lógica"] } ,
		
		  {question_text: "CSS sirve para…" ,
		   answer:"2" , answers: ["Guardar datos",
		                          "Crear estructura",
		                          "Dar formato y estilo"]
		  } , 
					 
		  {question_text: "API permite…" ,
		   answer:"2" , answers: ["Navegar por internet",
		                          "Editar imágenes",
		                          "Comunicar sistemas"]
		  },
		
		  {question_text: "JavaScript se ejecuta en…" ,
		   answer:"1" , answers: ["Servidor únicamente",
		                          "Navegador",
		                          "Base de datos"]
		  },
		
		  {question_text: "SQL se usa para…" ,
		   answer:"2" , answers: ["Diseñar pantallas",
		                          "Crear animaciones",
		                          "Gestionar datos"]
		  },
		
		  {question_text: "Etiqueta para enlace?" ,
		   answer:"1" , answers: ["<link>",
		                          "<a>",
		                          "<button>"]
		  },
		
		  {question_text: "Propiedad CSS para color de fondo?" ,
		   answer:"2" , answers: ["color",
		                          "font-size",
		                          "background-color"]
		  },
		
		  {question_text: "Git commit sirve para…" ,
		   answer:"1" , answers: ["Subir archivos al servidor",
		                          "Guardar cambios locales",
		                          "Eliminar proyecto"]
		  },
		
		  {question_text: "Etiqueta HTML para párrafo?" ,
		   answer:"2" , answers: ["<div>",
		                          "<span>",
		                          "<p>"]
		  },
		
		  {question_text: "JSON se usa para…" ,
		   answer:"1" , answers: ["Editar videos",
		                          "Intercambiar datos",
		                          "Diseñar páginas"]
		  }
		];
		
		var indexQuestion = 0;
		var currentDataQuestion = data[indexQuestion];
		var isAnswered = false;
		var score = 0;
					 
		loadQuestion.bind(this)();
		
		/*Carga la pregunta actual almacenada en currentDataQuestion */
		function loadQuestion() {
			this.question.gotoAndPlay("appear");
			this.question.txt_question.text = currentDataQuestion.question_text;
			this.question.answer0.txt_answer.text = currentDataQuestion.answers[0];
			this.question.answer1.txt_answer.text = currentDataQuestion.answers[1];
			this.question.answer2.txt_answer.text = currentDataQuestion.answers[2];
			
			this.question.answer0.gotoAndStop(0);
			this.question.answer1.gotoAndStop(0);
			this.question.answer2.gotoAndStop(0);
		}
		
		this.question.answer0.on("click" , onClickAnswer.bind(this));
		this.question.answer1.on("click" , onClickAnswer.bind(this));
		this.question.answer2.on("click" , onClickAnswer.bind(this));
		
		function onClickAnswer(e)
		{
			if (isAnswered == false)
			{
				var item = e.currentTarget;
				// item.name : devuelve el nombre de la referencia al cual se hizo click
				if (item.name == "answer" + currentDataQuestion.answer)
				{
					item.gotoAndStop("good");
					score += 100;
					this.txt_score.text = score;
				} else {
					item.gotoAndStop("bad");
				}
				
				isAnswered = true;
			
				createjs.Tween.get(this)
					.wait(1000)
					.call( function() {
						this.question.gotoAndPlay("out");
					}.bind(this))
					.wait(600)
					.call(loadNextQuestion.bind(this));
				
			}
		}
		
		function loadNextQuestion(e)
		{
			indexQuestion++;
			if (indexQuestion == data.length) 
			{
				stage.SCORE = score;
				this.parent.changePage(new lib.mc_over());
			}
			else {
				currentDataQuestion = data[indexQuestion];
				isAnswered = false;
				loadQuestion.bind(this)();
			}
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// Capa_5
	this.txt_score = new cjs.Text("0", "bold 13px 'Verdana'", "#00CCCC");
	this.txt_score.name = "txt_score";
	this.txt_score.textAlign = "center";
	this.txt_score.lineHeight = 18;
	this.txt_score.lineWidth = 65;
	this.txt_score.parent = this;
	this.txt_score.setTransform(49.5,47);

	this.timeline.addTween(cjs.Tween.get(this.txt_score).wait(1));

	// Capa_3
	this.question = new lib.mc_question();
	this.question.name = "question";
	this.question.setTransform(287.2,191.4,1,1,0,0,0,200,175);

	this.timeline.addTween(cjs.Tween.get(this.question).wait(1));

	// Capa_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#00CBCC").s().p("AAYAvIgHgTIgiAAIgHATIgYAAIAjhdIAbAAIAjBdgAgLALIAWAAIgLghg");
	this.shape.setTransform(65.2,23.325);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#00CBCC").s().p("AgbAvIAAgRIAQAAIAAg8IgQAAIAAgQIA2AAIAAAQIgPAAIAAA8IAPAAIAAARg");
	this.shape_1.setTransform(56.6,23.325);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#00CBCC").s().p("AgNAvIgihdIAZAAIAWBBIAXhBIAZAAIgiBdg");
	this.shape_2.setTransform(48.075,23.325);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#00CBCC").s().p("AgaAvIAAgRIAPAAIAAg8IgPAAIAAgQIA1AAIAAAQIgPAAIAAA8IAPAAIAAARg");
	this.shape_3.setTransform(39.55,23.325);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#00CBCC").s().p("AAQAvIgZgiIgLAAIAAAiIgYAAIAAhdIAoAAIAOABQAGABAFADQAGADADAFQADAFAAAIQAAAKgFAHQgFAFgJAFIAgAogAgUgDIAHAAIAKgBQADgBADgCIADgEIABgGQAAgEgBgCQgCgDgDgBIgFgCIgIAAIgIAAg");
	this.shape_4.setTransform(31.6,23.325);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#00CBCC").s().p("AgLAvIAAhLIgeAAIAAgSIBTAAIAAASIgeAAIAABLg");
	this.shape_5.setTransform(21.425,23.325);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.mc_game, new cjs.Rectangle(15,13,440,314.4), null);


// stage content:
(lib.preguntas = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	this.actionFrames = [0];
	this.isSingleFrame = false;
	// timeline functions:
	this.frame_0 = function() {
		if(this.isSingleFrame) {
			return;
		}
		if(this.totalFrames == 1) {
			this.isSingleFrame = true;
		}
		var page = new lib.mc_menu();
		this.addChild(page);
		
		this.changePage = function(newpage) {
			this.addChild(newpage);
			this.removeChild(page);
			page = newpage;
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// Capa_1
	this.instance = new lib.fondotecnologicoabstractosignointerrogacionconceptopreguntasfrecuentesrenderizacion3d_10892();
	this.instance.setTransform(0,0,1.7252,2.0513);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(540,360,540,360);
// library properties:
lib.properties = {
	id: 'A43A8923D57D2F42BE24CCC6F9177092',
	width: 1080,
	height: 720,
	fps: 24,
	color: "#323232",
	opacity: 1.00,
	manifest: [
		{src:"images/preguntas_atlas_1.png?1768112479265", id:"preguntas_atlas_1"}
	],
	preloads: []
};



// bootstrap callback support:

(lib.Stage = function(canvas) {
	createjs.Stage.call(this, canvas);
}).prototype = p = new createjs.Stage();

p.setAutoPlay = function(autoPlay) {
	this.tickEnabled = autoPlay;
}
p.play = function() { this.tickEnabled = true; this.getChildAt(0).gotoAndPlay(this.getTimelinePosition()) }
p.stop = function(ms) { if(ms) this.seek(ms); this.tickEnabled = false; }
p.seek = function(ms) { this.tickEnabled = true; this.getChildAt(0).gotoAndStop(lib.properties.fps * ms / 1000); }
p.getDuration = function() { return this.getChildAt(0).totalFrames / lib.properties.fps * 1000; }

p.getTimelinePosition = function() { return this.getChildAt(0).currentFrame / lib.properties.fps * 1000; }

an.bootcompsLoaded = an.bootcompsLoaded || [];
if(!an.bootstrapListeners) {
	an.bootstrapListeners=[];
}

an.bootstrapCallback=function(fnCallback) {
	an.bootstrapListeners.push(fnCallback);
	if(an.bootcompsLoaded.length > 0) {
		for(var i=0; i<an.bootcompsLoaded.length; ++i) {
			fnCallback(an.bootcompsLoaded[i]);
		}
	}
};

an.compositions = an.compositions || {};
an.compositions['A43A8923D57D2F42BE24CCC6F9177092'] = {
	getStage: function() { return exportRoot.stage; },
	getLibrary: function() { return lib; },
	getSpriteSheet: function() { return ss; },
	getImages: function() { return img; }
};

an.compositionLoaded = function(id) {
	an.bootcompsLoaded.push(id);
	for(var j=0; j<an.bootstrapListeners.length; j++) {
		an.bootstrapListeners[j](id);
	}
}

an.getComposition = function(id) {
	return an.compositions[id];
}


an.makeResponsive = function(isResp, respDim, isScale, scaleType, domContainers) {		
	var lastW, lastH, lastS=1;		
	window.addEventListener('resize', resizeCanvas);		
	resizeCanvas();		
	function resizeCanvas() {			
		var w = lib.properties.width, h = lib.properties.height;			
		var iw = window.innerWidth, ih=window.innerHeight;			
		var pRatio = window.devicePixelRatio || 1, xRatio=iw/w, yRatio=ih/h, sRatio=1;			
		if(isResp) {                
			if((respDim=='width'&&lastW==iw) || (respDim=='height'&&lastH==ih)) {                    
				sRatio = lastS;                
			}				
			else if(!isScale) {					
				if(iw<w || ih<h)						
					sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==1) {					
				sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==2) {					
				sRatio = Math.max(xRatio, yRatio);				
			}			
		}
		domContainers[0].width = w * pRatio * sRatio;			
		domContainers[0].height = h * pRatio * sRatio;
		domContainers.forEach(function(container) {				
			container.style.width = w * sRatio + 'px';				
			container.style.height = h * sRatio + 'px';			
		});
		stage.scaleX = pRatio*sRatio;			
		stage.scaleY = pRatio*sRatio;
		lastW = iw; lastH = ih; lastS = sRatio;            
		stage.tickOnUpdate = false;            
		stage.update();            
		stage.tickOnUpdate = true;		
	}
}
an.handleSoundStreamOnTick = function(event) {
	if(!event.paused){
		var stageChild = stage.getChildAt(0);
		if(!stageChild.paused || stageChild.ignorePause){
			stageChild.syncStreamSounds();
		}
	}
}
an.handleFilterCache = function(event) {
	if(!event.paused){
		var target = event.target;
		if(target){
			if(target.filterCacheList){
				for(var index = 0; index < target.filterCacheList.length ; index++){
					var cacheInst = target.filterCacheList[index];
					if((cacheInst.startFrame <= target.currentFrame) && (target.currentFrame <= cacheInst.endFrame)){
						cacheInst.instance.cache(cacheInst.x, cacheInst.y, cacheInst.w, cacheInst.h);
					}
				}
			}
		}
	}
}


})(createjs = createjs||{}, AdobeAn = AdobeAn||{});
var createjs, AdobeAn;
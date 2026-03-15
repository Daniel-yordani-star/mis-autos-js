 // Objeto principal
let autoprincipal ={
    modelo: "supramk4",
    marca: "tollota",
    ruedas: 4,

// Método arrancar
arrancar : function () {
 console.log ("arrancar"+ this.marca);
},

// Método frenar
frenar: function (){
console.log ("frenar"+ this.marca);
},
};


console.log(autoprincipal);


autoprincipal.marca="magclaren";

console.log(autoprincipal);

// Función constructora de autos
function auto(marca,modelo,ruedas,año) {
    this.marca= marca;
    this.modelo=modelo;
    this.ruedas=ruedas;
    this.año=año;

  // Método arrancar
  this.arrancar = function(){
        console.log(this.marca+"arranco" );
 };

 // Método frenar
 this.frenar = function(){
     console.log(this.marca+"frenar" );
};
}

// Crear autos
let auto1 = new auto ("ferrari","veneno","4","2016");
let auto2 = new auto ("onda","civit","4","2007");
let auto3 = new auto ("mercedes-bez","clase G","4","2025");


let autos = [auto1, auto2, auto3];

// Llamar métodos
auto1.arrancar();
auto2.frenar();

console.log(autos);
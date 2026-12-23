'use strict';
// PERSONAJES de Electronics Fight. Sus poderes están al final de js/poderes.js.
// Colores en rampas de [sombra, base, luz]
const PERSONAJES = [
  {
    id: 'valero', nombre: 'VALERO', apodo: 'EL PROFE',
    escala: 1.0, velocidad: 2.5, salto: 8.0, fuerza: 1.0, rapidez: 0.9,
    nervioso: false, trepa: false,
    ropa: { tipo: 'camiseta', camisa: ['#1e1e24', '#34343e', '#4a4a56'], raya: '#e8e8e8', pantalon: ['#101014', '#1e1e24', '#2e2e38'], piel: ['#c48460', '#eeb088', '#ffd4b0'], zapato: ['#0e0e10', '#2a2a2e'], mangaLarga: true, pantalonLargo: true },
    especial: 'EXAMEN SORPRESA', super: '¡LA IA TOMA EL AULA!',
    descripcion: 'DA CLASES Y SE LO PREGUNTA TODO A LA IA.',
    frases: ["¡ESTO ENTRA EN EL EXAMEN!", "¡SE LO HE PREGUNTADO A LA IA!", "¡SACAD UN FOLIO!"],
    popups: ['¡TOMA!', '¡ZAS!', '¡PUM!', '¡CRACK!', '¡BOOM!'],
    tema: 'oro',
  },
  {
    id: 'vicent', nombre: 'VICENT', apodo: 'EL QUE SIEMPRE SE RÍE',
    escala: 1.0, velocidad: 2.5, salto: 8.0, fuerza: 1.0, rapidez: 0.9,
    nervioso: false, trepa: false,
    ropa: { tipo: 'camiseta', camisa: ['#1e1e24', '#34343e', '#4a4a56'], raya: '#e8e8e8', pantalon: ['#101014', '#1e1e24', '#2e2e38'], piel: ['#c48460', '#eeb088', '#ffd4b0'], zapato: ['#0e0e10', '#2a2a2e'], mangaLarga: true, pantalonLargo: true },
    especial: 'RISAS, BAJO Y BUFANDA', super: '¡SALVEM EL CABANYAL!',
    descripcion: 'SIEMPRE SE ESTÁ RIENDO. DEL CABANYAL, DEL LEVANTE Y BAJISTA DE JOVEN.',
    frases: ["¡JAJAJAJA!", "¡EL CABANYAL NO ES TOCA!", "¡VAMOS LEVANTE!"],
    popups: ['¡TOMA!', '¡ZAS!', '¡PUM!', '¡CRACK!', '¡BOOM!'],
    tema: 'verde',
  },
  {
    id: 'david', nombre: 'DAVID', apodo: 'EL FOTÓGRAFO',
    escala: 1.0, velocidad: 2.5, salto: 8.0, fuerza: 1.0, rapidez: 0.9,
    nervioso: false, trepa: false,
    ropa: { tipo: 'camiseta', camisa: ['#1e1e24', '#34343e', '#4a4a56'], raya: '#e8e8e8', pantalon: ['#101014', '#1e1e24', '#2e2e38'], piel: ['#c48460', '#eeb088', '#ffd4b0'], zapato: ['#0e0e10', '#2a2a2e'], mangaLarga: true, pantalonLargo: true },
    especial: 'MÓVIL, MICRO Y BIBERÓN', super: '¡PAPÁ PRIMERIZO!',
    descripcion: 'LO FOTOGRAFÍA TODO CON EL MÓVIL Y LO TIENE TODO DOCUMENTADO. TRABAJA EN ANALOG, HACE LAS ENTREVISTAS Y ACABA DE SER PADRE.',
    frases: ["¡ESTO LO TENGO DOCUMENTADO!", "¡SONRÍE, QUE SALES MOVIDO!", "¿DÓNDE TE VES EN CINCO AÑOS?", "¡ESTA NOCHE NO HE DORMIDO NADA!"],
    popups: ['¡TOMA!', '¡ZAS!', '¡PUM!', '¡CRACK!', '¡BOOM!'],
    tema: 'fuego',
  },
  {
    id: 'joel', nombre: 'JOEL', apodo: 'EL CAPITÁN DEL TESLA',
    escala: 1.0, velocidad: 2.5, salto: 8.0, fuerza: 1.0, rapidez: 0.9,
    nervioso: false, trepa: false,
    ropa: { tipo: 'camiseta', camisa: ['#1e1e24', '#34343e', '#4a4a56'], raya: '#e8e8e8', pantalon: ['#101014', '#1e1e24', '#2e2e38'], piel: ['#c48460', '#eeb088', '#ffd4b0'], zapato: ['#0e0e10', '#2a2a2e'], mangaLarga: true, pantalonLargo: true },
    especial: 'ANCLA, CHIPS Y CLARINETE', super: '¡PILOTO AUTOMÁTICO!',
    descripcion: 'TIENE UN TESLA, NAVEGA EN VELERO, TOCA EL CLARINETE Y TRABAJA EN ANALOG.',
    frases: ["¡VIENTO EN POPA!", "¡MI TESLA CONDUCE SOLO!", "¡AL ABORDAJE!"],
    popups: ['¡TOMA!', '¡ZAS!', '¡PUM!', '¡CRACK!', '¡BOOM!'],
    tema: 'hielo',
  },
];
const BLOQUEADOS = [];

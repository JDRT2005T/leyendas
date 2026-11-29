// Contenido de "Leyendas del Grupo": clases, zonas, monstruos, objetos y eventos.
// Lo usan el bot (reglas) y la página (nombres y dibujos), así que aquí no va nada de WhatsApp.

export const CLASES = {
  guerrero: {
    nombre: 'Guerrero', icono: 'black-knight-helm', color: '#c0392b',
    texto: 'Mucha vida y golpes duros. Aguanta lo que le echen.',
    base: { vida: 110, ataque: 11, defensa: 7, magia: 2, agilidad: 4 },
    sube: { vida: 18, ataque: 2.6, defensa: 1.8, magia: 0.4, agilidad: 0.6 },
    golpe: 'Machetazo',
    habilidades: [
      { id: 'tajo', nombre: 'Tajo de Machete', nivel: 1, energia: 3, icono: 'machete', texto: 'Golpe de 170% de daño.', tipo: 'fisico', mult: 1.7 },
      { id: 'grito', nombre: 'Grito de Gallera', nivel: 4, energia: 4, icono: 'shouting', texto: '+60% defensa por 3 turnos y golpe suave.', tipo: 'defensa', mult: 0.6, turnos: 3 },
      { id: 'remolino', nombre: 'Remolino Costeño', nivel: 8, energia: 7, icono: 'whirlwind', texto: 'Gira como trompo: 280% de daño.', tipo: 'fisico', mult: 2.8 },
    ],
  },
  mago: {
    nombre: 'Mago', icono: 'wizard-face', color: '#8e44ad',
    texto: 'Hechizos que pegan durísimo, pero poca vida.',
    base: { vida: 80, ataque: 5, defensa: 4, magia: 15, agilidad: 6 },
    sube: { vida: 12, ataque: 1, defensa: 1.1, magia: 2.9, agilidad: 0.8 },
    golpe: 'Bastonazo',
    habilidades: [
      { id: 'fuego', nombre: 'Bola de Fuego', nivel: 1, energia: 3, icono: 'fire-ray', texto: 'Fuego mágico: 150% de tu magia.', tipo: 'magico', mult: 1.5 },
      { id: 'rezo', nombre: 'Rezo de la Abuela', nivel: 4, energia: 5, icono: 'prayer', texto: 'Te curas 30% de la vida.', tipo: 'cura', cura: 0.3 },
      { id: 'rayo', nombre: 'Rayo del Catatumbo', nivel: 8, energia: 7, icono: 'lightning-branches', texto: 'El relámpago eterno: 290% de tu magia.', tipo: 'magico', mult: 2.9 },
    ],
  },
  ladron: {
    nombre: 'Ladrón', icono: 'hooded-assassin', color: '#16a085',
    texto: 'Rápido, esquiva y saca golpes críticos. Roba oro.',
    base: { vida: 92, ataque: 10, defensa: 5, magia: 4, agilidad: 13 },
    sube: { vida: 14, ataque: 2.2, defensa: 1.3, magia: 0.6, agilidad: 1.6 },
    golpe: 'Navajazo',
    habilidades: [
      { id: 'trapera', nombre: 'Puñalada Trapera', nivel: 1, energia: 3, icono: 'backstab', texto: 'Por la espalda: crítico seguro (x2).', tipo: 'critico', mult: 2 },
      { id: 'cosquilleo', nombre: 'Cosquilleo', nivel: 4, energia: 3, icono: 'swap-bag', texto: 'Golpe de 100% y le robas oro.', tipo: 'robo', mult: 1 },
      { id: 'navajas', nombre: 'Lluvia de Navajas', nivel: 8, energia: 7, icono: 'thrown-daggers', texto: '3 navajas de 100% cada una.', tipo: 'multi', mult: 1, golpes: 3 },
    ],
  },
};

// nivel: desde qué nivel se puede entrar. rango: niveles de los monstruos
export const ZONAS = [
  {
    id: 'llanos', nombre: 'Llanos de Villa Arepa', nivel: 1, rango: [1, 4], icono: 'huts-village', color: '#7cb342',
    texto: 'Potreros, gallinas raras y gente que cobra el diario.',
    monstruos: ['rata', 'gallina', 'cobradiario', 'iguana', 'espantapajaros'],
    jefe: 'gallofino',
  },
  {
    id: 'cienaga', nombre: 'Ciénaga del Mohán', nivel: 4, rango: [4, 8], icono: 'swamp', color: '#26a69a',
    texto: 'Agua turbia, babillas tramposas y cantos raros en la noche.',
    monstruos: ['babilla', 'zancudo', 'sapo', 'llorona', 'murcielago'],
    jefe: 'mohan',
  },
  {
    id: 'selva', nombre: 'Selva del Chupacabras', nivel: 8, rango: [8, 12], icono: 'evil-tree', color: '#2e7d32',
    texto: 'Lianas, micos ladrones y algo que chupa cabras...',
    monstruos: ['mico', 'mapana', 'bruja', 'jaguar', 'arana'],
    jefe: 'chupacabras',
  },
  {
    id: 'sierra', nombre: 'Sierra del Dragón Vallenato', nivel: 12, rango: [12, 18], icono: 'mountains', color: '#5c6bc0',
    texto: 'Páramo helado, gólems de ladrillo y un dragón que canta.',
    monstruos: ['oso', 'golem', 'jinete', 'cuervo', 'ogro'],
    jefe: 'dragon',
  },
];

// f = qué tan fuerte es comparado con uno normal (vida, ataque, defensa, agilidad)
export const MONSTRUOS = {
  rata: { nombre: 'Rata Cachaquera', icono: 'rat', color: '#8d6e63', f: [0.8, 0.9, 0.8, 1.3], frase: 'Viene con ruana y todo.' },
  gallina: { nombre: 'Gallina Poseída', icono: 'chicken', color: '#ef6c00', f: [0.9, 1, 0.8, 1], frase: 'Pone huevos de candela.' },
  cobradiario: { nombre: 'Duende Cobradiario', icono: 'goblin-head', color: '#558b2f', f: [1, 1.05, 1, 1.1], frase: '¡Págueme lo de la semana, mijo!', robaOro: true },
  iguana: { nombre: 'Iguana Rabiosa', icono: 'lizard-tongue', color: '#43a047', f: [1.1, 0.95, 1.2, 0.8], frase: 'Te mira feo desde el palo.' },
  espantapajaros: { nombre: 'Espantapájaros Bailarín', icono: 'scarecrow', color: '#a1887f', f: [1.2, 1, 1, 0.7], frase: 'Baila champeta y pega.' },
  gallofino: { nombre: 'El Gallo Fino de la Gallera', icono: 'rooster', color: '#d84315', f: [3.6, 1.35, 1.3, 1.2], frase: '¡Kikirikí! Nadie le ha ganado en la gallera.', jefe: true },

  babilla: { nombre: 'Babilla Tramposa', icono: 'croc-jaws', color: '#33691e', f: [1.2, 1.05, 1.2, 0.8], frase: 'Se hace la dormida.' },
  zancudo: { nombre: 'Zancudo Gigante', icono: 'amber-mosquito', color: '#6d4c41', f: [0.7, 1.1, 0.6, 1.6], frase: 'Ese bicho tiene dengue y mal genio.' },
  sapo: { nombre: 'Sapo Brujo', icono: 'frog', color: '#7cb342', f: [1, 0.9, 1, 1], frase: 'Te escupe hechizos.', magico: true },
  llorona: { nombre: 'La Llorona con Parlante', icono: 'floating-ghost', color: '#90a4ae', f: [0.95, 1.15, 0.8, 1.1], frase: '¡Ay mis hijooos! (a todo volumen)', magico: true },
  murcielago: { nombre: 'Murciélago Chupasangre', icono: 'bat', color: '#4a148c', f: [0.8, 1, 0.8, 1.5], frase: 'Te roba vida.', chupa: true },
  mohan: { nombre: 'El Mohán', icono: 'wizard-staff', color: '#00695c', f: [3.8, 1.35, 1.3, 1.1], frase: 'El brujo del río no deja pasar a nadie.', jefe: true, magico: true },

  mico: { nombre: 'Mico Ladrón', icono: 'monkey', color: '#795548', f: [0.85, 1, 0.8, 1.6], frase: 'Ya te sacó la billetera.', robaOro: true },
  mapana: { nombre: 'Culebra Mapaná', icono: 'snake', color: '#827717', f: [0.9, 1.2, 0.9, 1.3], frase: 'Muerde y envenena.' },
  bruja: { nombre: 'Bruja de Escoba Eléctrica', icono: 'witch-flight', color: '#6a1b9a', f: [0.9, 1.2, 0.8, 1.1], frase: 'La escoba es recargable.', magico: true },
  jaguar: { nombre: 'Jaguar Mañoso', icono: 'feline', color: '#f9a825', f: [1.1, 1.15, 1, 1.3], frase: 'Te caza en silencio.' },
  arana: { nombre: 'Araña Mona', icono: 'masked-spider', color: '#37474f', f: [1, 1.05, 1.1, 1], frase: 'Ocho patas y cero amigos.' },
  chupacabras: { nombre: 'El Chupacabras de Sincelejo', icono: 'werewolf', color: '#4e342e', f: [4, 1.4, 1.3, 1.2], frase: 'Ya no quedan cabras. Ahora va por ti.', jefe: true, chupa: true },

  oso: { nombre: 'Oso de Anteojos Bravo', icono: 'bear-head', color: '#5d4037', f: [1.3, 1.1, 1.2, 0.8], frase: 'Las gafas son de verdad.' },
  golem: { nombre: 'Gólem de Ladrillo', icono: 'rock-golem', color: '#bf360c', f: [1.5, 1, 1.5, 0.5], frase: 'Lo hicieron con lo que sobró de la obra.' },
  jinete: { nombre: 'Jinete Sin Cabeza en Moto', icono: 'cloaked-figure-on-horseback', color: '#263238', f: [1, 1.25, 1, 1.3], frase: 'Sin casco y sin cabeza.' },
  cuervo: { nombre: 'Cuervo del Páramo', icono: 'raven', color: '#212121', f: [0.8, 1.15, 0.8, 1.7], frase: 'Grazna en vallenato.' },
  ogro: { nombre: 'Ogro Guayabo', icono: 'ogre', color: '#689f38', f: [1.6, 1.2, 1.1, 0.6], frase: 'Amaneció enguayabado y bravo.' },
  dragon: { nombre: 'El Dragón Vallenato', icono: 'dragon-head', color: '#b71c1c', f: [4.2, 1.45, 1.35, 1.1], frase: 'Canta un paseo y te quema la ruana.', jefe: true, magico: true },
};

// Jefes del día: leyendas colombianas. Todos el grupo le pega al mismo.
export const JEFES_DIA = [
  { id: 'madremonte', nombre: 'La Madremonte', icono: 'evil-tree', color: '#2e7d32', frase: 'Cuida el monte y castiga a los infieles.' },
  { id: 'sombreron', nombre: 'El Sombrerón', icono: 'sombrero', color: '#3e2723', frase: 'Persigue a los parranderos y les quita el sombrero.' },
  { id: 'patasola', nombre: 'La Patasola', icono: 'witch-face', color: '#880e4f', frase: 'Salta en una sola pata por la selva.' },
  { id: 'caiman', nombre: 'El Hombre Caimán', icono: 'lizardman', color: '#1b5e20', frase: 'Mitad hombre, mitad caimán, todo chismoso.' },
  { id: 'silbon', nombre: 'El Silbón', icono: 'hooded-figure', color: '#263238', frase: 'Si lo oyes cerca, está lejos... si lo oyes lejos, ¡corre!' },
  { id: 'tunda', nombre: 'La Tunda', icono: 'swamp-bat', color: '#4a148c', frase: 'Se disfraza de tu mamá para llevarte al manglar.' },
  { id: 'mohana', nombre: 'La Mohana', icono: 'mermaid', color: '#006064', frase: 'Canta en el río y te jala para abajo.' },
];

// tipo: arma | armadura | accesorio | consumible | trofeo.  nivel: desde qué nivel aparece en la tienda.
// Sin precio = no se vende en la tienda (solo sale en botines).
export const OBJETOS = {
  // armas
  machete_oxidado: { nombre: 'Machete Oxidado', tipo: 'arma', icono: 'machete', nivel: 1, precio: 30, bono: { ataque: 3 } },
  varita_totumo: { nombre: 'Varita de Totumo', tipo: 'arma', icono: 'fairy-wand', nivel: 1, precio: 30, bono: { magia: 4 } },
  navaja_barbero: { nombre: 'Navaja de Barbero', tipo: 'arma', icono: 'butterfly-knife', nivel: 1, precio: 30, bono: { ataque: 2, agilidad: 2 } },
  bate_guayacan: { nombre: 'Bate de Guayacán', tipo: 'arma', icono: 'baseball-bat', nivel: 3, precio: 95, bono: { ataque: 7 } },
  baston_chaman: { nombre: 'Bastón de Chamán', tipo: 'arma', icono: 'skull-staff', nivel: 3, precio: 95, bono: { magia: 9 } },
  cuchillo_carnicero: { nombre: 'Cuchillo de Carnicero', tipo: 'arma', icono: 'bowie-knife', nivel: 3, precio: 95, bono: { ataque: 5, agilidad: 4 } },
  machete_tramontina: { nombre: 'Machete Tramontina', tipo: 'arma', icono: 'broadsword', nivel: 6, precio: 380, bono: { ataque: 12 } },
  cetro_esmeralda: { nombre: 'Cetro de Esmeralda', tipo: 'arma', icono: 'crystal-wand', nivel: 6, precio: 380, bono: { magia: 15 } },
  dagas_gemelas: { nombre: 'Dagas Gemelas', tipo: 'arma', icono: 'daggers', nivel: 6, precio: 380, bono: { ataque: 9, agilidad: 7 } },
  espada_libertador: { nombre: 'Espada del Libertador', tipo: 'arma', icono: 'piercing-sword', nivel: 10, precio: 900, bono: { ataque: 19, defensa: 3 } },
  baculo_catatumbo: { nombre: 'Báculo del Catatumbo', tipo: 'arma', icono: 'crescent-staff', nivel: 10, precio: 900, bono: { magia: 24 } },
  garras_jaguar: { nombre: 'Garras de Jaguar', tipo: 'arma', icono: 'claws', nivel: 10, precio: 900, bono: { ataque: 15, agilidad: 11 } },
  machete_mompox: { nombre: 'Machete de Oro de Mompox', tipo: 'arma', icono: 'sword-brandish', nivel: 14, precio: 1800, bono: { ataque: 27, defensa: 4 } },
  baculo_muisca: { nombre: 'Báculo Muisca del Sol', tipo: 'arma', icono: 'sun-priest', nivel: 14, precio: 1800, bono: { magia: 34 } },
  navajas_sombra: { nombre: 'Navajas de la Sombra', tipo: 'arma', icono: 'stiletto', nivel: 14, precio: 1800, bono: { ataque: 21, agilidad: 16 } },
  hacha_dragon: { nombre: 'Hacha del Dragón', tipo: 'arma', icono: 'dragon-breath', nivel: 14, bono: { ataque: 28, magia: 10 }, raro: true },
  // armaduras
  camiseta_seleccion: { nombre: 'Camiseta de la Selección', tipo: 'armadura', icono: 't-shirt', nivel: 1, precio: 25, bono: { defensa: 2, vida: 10 } },
  ruana_lana: { nombre: 'Ruana de Lana', tipo: 'armadura', icono: 'cape-armor', nivel: 3, precio: 85, bono: { defensa: 5, vida: 25 } },
  chaleco_carton: { nombre: 'Chaleco Antibalas de Cartón', tipo: 'armadura', icono: 'kevlar-vest', nivel: 6, precio: 340, bono: { defensa: 9, vida: 40 } },
  escamas_babilla: { nombre: 'Armadura de Escamas de Babilla', tipo: 'armadura', icono: 'scale-mail', nivel: 10, precio: 850, bono: { defensa: 15, vida: 70 } },
  coraza_dorada: { nombre: 'Coraza Dorada del Dorado', tipo: 'armadura', icono: 'breastplate', nivel: 14, precio: 1700, bono: { defensa: 22, vida: 110 } },
  manto_mohan: { nombre: 'Manto del Mohán', tipo: 'armadura', icono: 'robe', nivel: 6, bono: { defensa: 8, magia: 8, vida: 40 }, raro: true },
  // accesorios
  sombrero_vueltiao: { nombre: 'Sombrero Vueltiao', tipo: 'accesorio', icono: 'sombrero', nivel: 2, precio: 60, bono: { agilidad: 4, defensa: 1 } },
  escapulario: { nombre: 'Escapulario Bendito', tipo: 'accesorio', icono: 'primitive-necklace', nivel: 2, precio: 60, bono: { vida: 25 } },
  mochila_wayuu: { nombre: 'Mochila Wayúu', tipo: 'accesorio', icono: 'light-backpack', nivel: 5, precio: 300, bono: { agilidad: 3 }, oro: 0.25 },
  collar_esmeraldas: { nombre: 'Collar de Esmeraldas', tipo: 'accesorio', icono: 'emerald-necklace', nivel: 8, precio: 600, bono: { magia: 7, defensa: 5, vida: 30 } },
  pluma_gallo: { nombre: 'Pluma del Gallo Fino', tipo: 'accesorio', icono: 'feather', nivel: 3, bono: { ataque: 4, agilidad: 4 }, raro: true },
  colmillo_chupacabras: { nombre: 'Colmillo del Chupacabras', tipo: 'accesorio', icono: 'fangs', nivel: 9, bono: { ataque: 8, agilidad: 6, vida: 30 }, raro: true },
  corona_leyenda: { nombre: 'Corona de Leyenda', tipo: 'accesorio', icono: 'crown', nivel: 1, bono: { ataque: 5, magia: 5, defensa: 5, vida: 50 }, raro: true },
  // consumibles
  aguapanela: { nombre: 'Aguapanela con Limón', tipo: 'consumible', icono: 'coffee-mug', nivel: 1, precio: 15, cura: 45, texto: 'Cura 45 de vida.' },
  sancocho: { nombre: 'Sancocho de Gallina', tipo: 'consumible', icono: 'bubbling-bowl', nivel: 4, precio: 55, curaPct: 1, texto: 'Te deja con la vida llena.' },
  tinto: { nombre: 'Tinto Cargado', tipo: 'consumible', icono: 'coffee-cup', nivel: 1, precio: 35, aguante: 5, texto: '+5 de aguante para explorar.' },
  bocadillo: { nombre: 'Bocadillo Veleño', tipo: 'consumible', icono: 'chocolate-bar', nivel: 2, precio: 25, energia: 6, texto: 'En combate: +6 de energía.' },
};

// Lo que puede soltar cada monstruo (además del oro). [objeto, probabilidad]
export const BOTIN = {
  normal: [['aguapanela', 0.12], ['bocadillo', 0.05], ['tinto', 0.03]],
  gallofino: [['pluma_gallo', 0.6], ['sancocho', 1]],
  mohan: [['manto_mohan', 0.5], ['sancocho', 1]],
  chupacabras: [['colmillo_chupacabras', 0.5], ['sancocho', 1]],
  dragon: [['hacha_dragon', 0.45], ['sancocho', 1]],
};

// Cosas que pasan al explorar cuando no sale monstruo
export const EVENTOS = [
  { id: 'cofre', peso: 14, icono: 'open-treasure-chest', titulo: '¡Un cofre!', texto: 'Encontraste un cofre medio enterrado.' },
  { id: 'trampa', peso: 9, icono: 'wolf-trap', titulo: '¡Trampa!', texto: 'Pisaste una trampa de cazador.' },
  { id: 'abuela', peso: 5, icono: 'bubbling-bowl', titulo: 'La abuela del camino', texto: 'Una abuela te regala un plato de sancocho. "¡Coma, mijo, que está muy flaco!"' },
  { id: 'borracho', peso: 4, icono: 'beer-stein', titulo: 'El borracho sabio', texto: 'Un borracho te da consejos de pelea... y algunos sirven.' },
  { id: 'bus', peso: 4, icono: 'bus', titulo: '¡Te robaron en el bus!', texto: 'Te dieron papaya y te sacaron plata del bolsillo.' },
  { id: 'pajaro', peso: 4, icono: 'hummingbird', titulo: 'El colibrí dorado', texto: 'Un colibrí brillante deja caer monedas a tus pies.' },
  { id: 'chisme', peso: 3, icono: 'chat-bubble', titulo: 'Chisme del pueblo', texto: 'Te quedaste oyendo chisme una hora. No ganaste nada, pero ahora sabes todo.' },
];

// ---------- cuentas (las comparten el bot y la página) ----------
export const MAX_NIVEL = 30;
export const xpParaSubir = n => Math.round(50 * n ** 1.55);
export const AGUANTE_MAX = 12, AGUANTE_MIN = 8;        // 1 de aguante cada 8 minutos
export const VIDA_REGEN_MIN = 0.01;                    // 1% de la vida por minuto fuera de combate
export const precioPosada = nivel => 8 + nivel * 6;
export const ventaDe = o => Math.max(1, Math.floor((o.precio || 40 * (o.nivel || 1)) * 0.4));

export function estadisticas(j) {
  const c = CLASES[j.clase], n = j.nivel - 1;
  const s = {};
  for (const k of Object.keys(c.base)) s[k] = Math.round(c.base[k] + c.sube[k] * n);
  let oro = 0;
  for (const id of Object.values(j.equipo || {})) {
    const o = OBJETOS[id];
    if (!o) continue;
    for (const [k, v] of Object.entries(o.bono || {})) s[k] += v;
    oro += o.oro || 0;
  }
  s.energia = 10 + Math.floor(j.nivel / 2);
  s.bonoOro = oro;
  return s;
}

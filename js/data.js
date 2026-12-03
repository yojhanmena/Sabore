/* ==========================================================================
   SABORÉ · data.js
   Catálogo de recetas, categorías y países.
   --------------------------------------------------------------------------
   Esquema de una receta:
   {
     id, nombre, desc, cat, cats[], pais, img (id de Unsplash),
     prep (min), cocc (min), dif: Fácil|Media|Alta, porc, cal (0-5),
     ing: [[nombre, cantidad, unidad], ...],
     pas: [paso, ...],
     nut: {cal, prot, carb, gras, fib},
     tags: [saludable|vegetariana|vegana|alto-proteina|bajo-calorias|tradicional],
     fecha: 'YYYY-MM-DD'
   }
   ========================================================================== */

const RECETAS = [
/* ------------------------------ DESAYUNOS ------------------------------ */
{id:1,nombre:"Arepa de huevo costeña",desc:"Crujiente arepa de maíz rellena de huevo y carne, el desayuno insignia de la costa Caribe colombiana.",cat:"Comida colombiana",cats:["Comida colombiana","Desayunos"],pais:"Colombia",img:"1498837167922-ddd27525d352",prep:20,cocc:10,dif:"Media",porc:4,cal:4.8,
 ing:[["Harina de maíz precocida",300,"g"],["Huevos",4,"unidades"],["Carne molida de res",150,"g"],["Cebolla larga picada",30,"g"],["Sal",1,"cucharadita"],["Aceite para freír",500,"ml"]],
 pas:["Amasa la harina con agua tibia y sal hasta obtener una masa suave y maleable.","Forma discos y fríelos brevemente por ambos lados; retíralos antes de que doren del todo.","Abre cada disco, rellena con la carne guisada y un huevo crudo, y sella los bordes con cuidado.","Fríe de nuevo hasta que el huevo cuaje y la superficie quede bien dorada. Escurre sobre papel."],
 nut:{cal:410,prot:18,carb:38,gras:21,fib:3},tags:["tradicional"],fecha:"2024-02-11"},

{id:2,nombre:"Huevos pericos con arepa",desc:"Huevos revueltos con tomate y cebolla, servidos con arepa caliente y mantequilla.",cat:"Desayunos",cats:["Desayunos"],pais:"Colombia",img:"1525351484163-7529414344d8",prep:8,cocc:7,dif:"Fácil",porc:2,cal:4.7,
 ing:[["Huevos",4,"unidades"],["Tomate",1,"unidad"],["Cebolla cabezona",1,"unidad"],["Cebollín",20,"g"],["Mantequilla",20,"g"],["Arepas",4,"unidades"]],
 pas:["Pica el tomate, la cebolla y el cebollín en cubos muy pequeños.","Sofríe la cebolla en la mantequilla hasta que esté transparente y añade el tomate.","Agrega los huevos batidos y revuelve lentamente a fuego bajo hasta que cuajen sin secarse.","Sirve de inmediato con las arepas asadas y un toque de sal."],
 nut:{cal:320,prot:16,carb:24,gras:17,fib:3},tags:["tradicional"],fecha:"2024-01-22"},

{id:3,nombre:"Tostadas de aguacate con huevo poché",desc:"Pan artesanal tostado con aguacate cremoso, huevo poché y un toque de limón.",cat:"Desayunos",cats:["Desayunos","Comida saludable"],pais:"México",img:"1533089860892-a7c6f0a88666",prep:10,cocc:5,dif:"Fácil",porc:2,cal:4.9,
 ing:[["Pan artesanal",4,"rebanadas"],["Aguacate",2,"unidades"],["Huevos",4,"unidades"],["Limón",1,"unidad"],["Aceite de oliva",10,"ml"],["Sal y pimienta",1,"pizca"]],
 pas:["Tuesta las rebanadas de pan hasta que estén doradas y crujientes.","Machaca el aguacate con limón, sal y pimienta hasta obtener una crema.","Cocina los huevos en agua con un chorrito de vinagre durante tres minutos para lograr la yema líquida.","Unta el aguacate sobre el pan y coloca encima cada huevo poché."],
 nut:{cal:380,prot:15,carb:30,gras:23,fib:8},tags:["saludable","alto-proteina"],fecha:"2024-05-03"},

{id:4,nombre:"Pancakes esponjosos de vainilla",desc:"Tortitas doradas y esponjosas con mantequilla derretida y un hilo de miel.",cat:"Desayunos",cats:["Desayunos"],pais:"Estados Unidos",img:"1567620905732-2d1ec7ab7445",prep:10,cocc:15,dif:"Fácil",porc:4,cal:4.6,
 ing:[["Harina de trigo",200,"g"],["Leche",250,"ml"],["Huevo",1,"unidad"],["Azúcar",30,"g"],["Polvo de hornear",10,"g"],["Mantequilla",30,"g"],["Miel",40,"g"]],
 pas:["Mezcla los ingredientes secos en un bol y reserva.","Bate el huevo con la leche y la mantequilla derretida; incorpora a los secos sin batir en exceso.","Cocina pequeñas porciones en una sartén caliente hasta que aparezcan burbujas y voltea.","Sirve apiladas con mantequilla y un hilo de miel."],
 nut:{cal:420,prot:11,carb:62,gras:14,fib:2},tags:[],fecha:"2024-01-09"},

{id:5,nombre:"Bowl de avena con frutos rojos y chía",desc:"Avena cremosa con chía, almendras y frutos rojos frescos. Un desayuno ligero y completo.",cat:"Desayunos",cats:["Desayunos","Comida saludable"],pais:"Estados Unidos",img:"1517686469429-8bdb88b9f907",prep:8,cocc:6,dif:"Fácil",porc:2,cal:4.5,
 ing:[["Avena en hojuelas",80,"g"],["Leche",250,"ml"],["Semillas de chía",15,"g"],["Frutos rojos",100,"g"],["Miel",15,"g"],["Almendras laminadas",20,"g"]],
 pas:["Cocina la avena con la leche a fuego medio durante cinco minutos, removiendo.","Retira del fuego e incorpora la chía y la miel.","Sirve en un bol y corona con los frutos rojos y las almendras laminadas.","Deja reposar un minuto para que la chía gelifique."],
 nut:{cal:340,prot:13,carb:48,gras:10,fib:9},tags:["saludable","vegetariana","bajo-calorias"],fecha:"2024-04-18"},

{id:6,nombre:"Smoothie bowl de mango y coco",desc:"Base cremosa de mango y yogur griego con granola crujiente y coco rallado.",cat:"Desayunos",cats:["Desayunos","Bebidas"],pais:"Tailandia",img:"1490645935967-10de6ba17061",prep:10,cocc:0,dif:"Fácil",porc:2,cal:4.6,
 ing:[["Mango maduro",200,"g"],["Banano",1,"unidad"],["Leche de coco",150,"ml"],["Yogur griego",100,"g"],["Coco rallado",15,"g"],["Granola",30,"g"]],
 pas:["Congela el mango y el banano en trozos durante al menos dos horas.","Licúa con la leche de coco y el yogur hasta obtener una textura espesa.","Sirve en un bol y decora con granola, coco rallado y trozos de mango fresco.","Consume de inmediato para conservar la textura."],
 nut:{cal:310,prot:9,carb:48,gras:10,fib:6},tags:["saludable","vegetariana"],fecha:"2024-06-02"},

{id:7,nombre:"Molletes mexicanos",desc:"Pan bolillo con frijoles refritos, queso gratinado y pico de gallo fresco.",cat:"Desayunos",cats:["Desayunos","Comida mexicana"],pais:"México",img:"1519708227418-c8fd9a32b7a2",prep:12,cocc:8,dif:"Fácil",porc:2,cal:4.5,
 ing:[["Pan bolillo",2,"unidades"],["Frijoles refritos",200,"g"],["Queso manchego",150,"g"],["Tomate",1,"unidad"],["Cebolla",1,"unidad"],["Cilantro",15,"g"],["Chile serrano",1,"unidad"]],
 pas:["Parte los bolillos a la mitad y tuéstalos ligeramente en el horno.","Unta una capa generosa de frijoles y cubre con el queso rallado.","Gratina hasta que el queso se funda y dore.","Prepara el pico de gallo picando tomate, cebolla, cilantro y chile; sirve sobre el pan."],
 nut:{cal:390,prot:19,carb:45,gras:15,fib:7},tags:["vegetariana"],fecha:"2024-03-05"},

{id:8,nombre:"Tamal de maíz con queso",desc:"Masa de maíz suave rellena de queso campesino, envuelta en hoja de plátano.",cat:"Desayunos",cats:["Desayunos","Comida colombiana"],pais:"Colombia",img:"1512058564366-18510be2db19",prep:25,cocc:45,dif:"Media",porc:6,cal:4.4,
 ing:[["Masa de maíz",400,"g"],["Queso campesino",200,"g"],["Mantequilla",40,"g"],["Caldo de pollo",150,"ml"],["Hojas de plátano",6,"unidades"],["Sal",1,"cucharadita"]],
 pas:["Mezcla la masa con el caldo tibio, la mantequilla y la sal hasta obtener una pasta homogénea.","Pasa las hojas de plátano por agua caliente para que sean flexibles.","Extiende la masa sobre cada hoja, coloca el queso en el centro y envuelve formando paquetes.","Cocina al vapor durante 45 minutos y deja reposar antes de servir."],
 nut:{cal:360,prot:14,carb:40,gras:16,fib:4},tags:["vegetariana","tradicional"],fecha:"2024-02-28"},

/* ------------------------------ ALMUERZOS ------------------------------ */
{id:9,nombre:"Chilaquiles rojos con pollo",desc:"Tortillas crujientes bañadas en salsa roja con pollo desmechado, crema y queso fresco.",cat:"Comida mexicana",cats:["Comida mexicana","Almuerzos"],pais:"México",img:"1565299585323-38d6b0865b47",prep:15,cocc:20,dif:"Media",porc:4,cal:4.8,
 ing:[["Tortillas de maíz",8,"unidades"],["Salsa roja",300,"ml"],["Pollo desmechado",250,"g"],["Crema",60,"ml"],["Queso fresco",80,"g"],["Cebolla",1,"unidad"],["Cilantro",15,"g"]],
 pas:["Corta las tortillas en triángulos y fríelas hasta que estén crujientes. Escurre.","Calienta la salsa roja y añade el pollo desmechado.","Incorpora las tortillas y mezcla rápido para que no se ablanden.","Sirve con crema, queso desmoronado, cebolla y cilantro fresco."],
 nut:{cal:480,prot:28,carb:42,gras:22,fib:6},tags:["tradicional"],fecha:"2024-05-21"},

{id:10,nombre:"Bandeja paisa",desc:"El plato más contundente de Antioquia: frijoles, arroz, carne, chicharrón, huevo y plátano.",cat:"Comida colombiana",cats:["Comida colombiana","Almuerzos"],pais:"Colombia",img:"1504674900247-0877df9cc836",prep:30,cocc:60,dif:"Alta",porc:4,cal:4.9,
 ing:[["Frijoles cargamanto",300,"g"],["Arroz blanco",200,"g"],["Carne molida",200,"g"],["Chicharrón",150,"g"],["Huevos",2,"unidades"],["Plátano maduro",2,"unidades"],["Arepas",2,"unidades"],["Aguacate",1,"unidad"]],
 pas:["Remoja los frijoles desde la noche anterior y cocínalos con hogao hasta que estén tiernos.","Prepara el arroz y el hogao por separado.","Fríe el chicharrón, el plátano y los huevos.","Sirve todos los componentes en un plato amplio con arepa y aguacate."],
 nut:{cal:890,prot:42,carb:78,gras:45,fib:12},tags:["tradicional"],fecha:"2024-01-30"},

{id:11,nombre:"Pollo guisado con papas criollas",desc:"Pollo cocido lentamente en un guiso de tomate y cebolla con papas criollas.",cat:"Pollo",cats:["Pollo","Almuerzos"],pais:"Colombia",img:"1516100882582-96c3a05fe590",prep:15,cocc:40,dif:"Fácil",porc:4,cal:4.7,
 ing:[["Pollo en presas",800,"g"],["Papas criollas",500,"g"],["Tomate",2,"unidades"],["Cebolla",1,"unidad"],["Ajo",3,"dientes"],["Comino",1,"cucharadita"],["Color",1,"cucharadita"]],
 pas:["Sazona el pollo con sal, comino y color.","Prepara un hogao con tomate, cebolla y ajo.","Añade el pollo y sofríe hasta sellar; incorpora agua y cocina tapado 25 minutos.","Agrega las papas y cocina hasta que estén tiernas y la salsa espese."],
 nut:{cal:460,prot:34,carb:30,gras:20,fib:5},tags:["alto-proteina"],fecha:"2024-03-19"},

{id:12,nombre:"Lomo de cerdo a la naranja",desc:"Lomo jugoso glaseado con naranja, miel y romero fresco.",cat:"Carnes",cats:["Carnes","Almuerzos"],pais:"España",img:"1544025162-d76694265947",prep:15,cocc:30,dif:"Media",porc:4,cal:4.7,
 ing:[["Lomo de cerdo",700,"g"],["Naranjas",3,"unidades"],["Miel",30,"g"],["Ajo",2,"dientes"],["Romero fresco",2,"ramas"],["Aceite de oliva",20,"ml"]],
 pas:["Sella el lomo en aceite caliente hasta dorar por todos los lados.","Exprime dos naranjas y mezcla el jugo con la miel y el ajo picado.","Vierte la mezcla sobre la carne, añade el romero y hornea 25 minutos a 190 °C.","Deja reposar cinco minutos, corta en medallones y baña con la salsa reducida."],
 nut:{cal:430,prot:35,carb:18,gras:24,fib:1},tags:["alto-proteina"],fecha:"2024-04-07"},

{id:13,nombre:"Estofado de res al vino tinto",desc:"Carne de res cocida a fuego lento con vino tinto, zanahoria y hierbas aromáticas.",cat:"Carnes",cats:["Carnes","Cenas"],pais:"Francia",img:"1600891964092-4316c288032e",prep:20,cocc:120,dif:"Alta",porc:6,cal:4.8,
 ing:[["Carne de res para estofar",800,"g"],["Vino tinto",400,"ml"],["Zanahoria",2,"unidades"],["Cebolla",1,"unidad"],["Apio",2,"tallos"],["Tomate",2,"unidades"],["Laurel",2,"hojas"]],
 pas:["Seca y sella la carne en una olla caliente hasta dorar. Retira.","Sofríe la cebolla, la zanahoria, el apio y el tomate.","Devuelve la carne, añade el vino, el laurel y agua hasta cubrir.","Cocina a fuego bajo tapado durante dos horas, hasta que la carne se deshaga."],
 nut:{cal:520,prot:38,carb:16,gras:30,fib:3},tags:["tradicional"],fecha:"2024-02-02"},

{id:14,nombre:"Pechuga de pollo al limón y hierbas",desc:"Pechuga marinada con limón, tomillo y romero, jugosa y ligera.",cat:"Pollo",cats:["Pollo","Almuerzos","Comida saludable"],pais:"España",img:"1432139555190-58524dae6a55",prep:15,cocc:20,dif:"Fácil",porc:2,cal:4.6,
 ing:[["Pechugas de pollo",2,"unidades"],["Limón",2,"unidades"],["Tomillo fresco",3,"ramas"],["Romero fresco",2,"ramas"],["Ajo",2,"dientes"],["Aceite de oliva",15,"ml"]],
 pas:["Marina las pechugas con el jugo de limón, el ajo y las hierbas durante 20 minutos.","Calienta una plancha con aceite de oliva.","Cocina el pollo cuatro minutos por cada lado sin moverlo para lograr una costra dorada.","Deja reposar y sirve con rodajas de limón."],
 nut:{cal:290,prot:38,carb:6,gras:12,fib:1},tags:["saludable","alto-proteina","bajo-calorias"],fecha:"2024-05-14"},

{id:15,nombre:"Salmón a la mantequilla de limón",desc:"Filete de salmón sellado y bañado en mantequilla noisette con limón y eneldo.",cat:"Pescados y mariscos",cats:["Pescados y mariscos","Cenas"],pais:"Francia",img:"1467003909585-2f8a72700288",prep:10,cocc:12,dif:"Media",porc:2,cal:4.9,
 ing:[["Filetes de salmón",2,"unidades"],["Mantequilla",40,"g"],["Limón",1,"unidad"],["Eneldo fresco",10,"g"],["Ajo",1,"diente"],["Sal",1,"pizca"]],
 pas:["Seca bien los filetes y sazona con sal y pimienta.","Sella el salmón por el lado de la piel hasta que quede crujiente.","Derrite la mantequilla con el ajo y el jugo de limón hasta que tome un tono dorado.","Baña el salmón con la salsa y termina con eneldo fresco."],
 nut:{cal:380,prot:34,carb:4,gras:26,fib:0},tags:["alto-proteina"],fecha:"2024-06-11"},

{id:16,nombre:"Costillas BBQ ahumadas",desc:"Costillas de cerdo cocidas lentamente y glaseadas con salsa barbacoa ahumada.",cat:"Carnes",cats:["Carnes","Cenas"],pais:"Estados Unidos",img:"1555939594-58d7cb561ad1",prep:20,cocc:150,dif:"Alta",porc:4,cal:4.7,
 ing:[["Costillas de cerdo",1000,"g"],["Salsa barbacoa",250,"ml"],["Azúcar morena",40,"g"],["Pimentón ahumado",10,"g"],["Ajo en polvo",8,"g"],["Vinagre de manzana",30,"ml"]],
 pas:["Retira la membrana de las costillas y frota con azúcar, pimentón y ajo en polvo.","Envuelve en papel aluminio y hornea a 150 °C durante dos horas.","Pincela con la salsa barbacoa mezclada con vinagre y sube la temperatura a 200 °C.","Glasea cada 10 minutos hasta que la superficie quede brillante y caramelizada."],
 nut:{cal:620,prot:40,carb:28,gras:38,fib:1},tags:[],fecha:"2024-03-27"},

/* -------------------------------- CENAS -------------------------------- */
{id:17,nombre:"Crema de calabaza y jengibre",desc:"Sopa sedosa de calabaza asada con un toque cálido de jengibre.",cat:"Sopas",cats:["Sopas","Cenas","Comida saludable"],pais:"Francia",img:"1547592180-85f173990554",prep:12,cocc:30,dif:"Fácil",porc:4,cal:4.6,
 ing:[["Calabaza",800,"g"],["Cebolla",1,"unidad"],["Jengibre fresco",15,"g"],["Caldo de verduras",800,"ml"],["Crema de leche",100,"ml"],["Aceite de oliva",20,"ml"]],
 pas:["Asa la calabaza en cubos con aceite durante 25 minutos.","Sofríe la cebolla y el jengibre en una olla.","Añade la calabaza y el caldo; cocina 10 minutos.","Licúa hasta obtener una crema fina e incorpora la crema de leche antes de servir."],
 nut:{cal:210,prot:5,carb:28,gras:9,fib:5},tags:["saludable","vegetariana","bajo-calorias"],fecha:"2024-04-24"},

{id:18,nombre:"Berenjenas rellenas de verduras",desc:"Berenjenas horneadas rellenas de tomate, pimiento y mozzarella gratinada.",cat:"Comida vegetariana",cats:["Comida vegetariana","Cenas"],pais:"Italia",img:"1540420773420-3366772f4999",prep:20,cocc:35,dif:"Media",porc:4,cal:4.5,
 ing:[["Berenjenas",2,"unidades"],["Tomate",3,"unidades"],["Cebolla",1,"unidad"],["Pimiento rojo",1,"unidad"],["Queso mozzarella",120,"g"],["Albahaca fresca",10,"g"],["Aceite de oliva",25,"ml"]],
 pas:["Corta las berenjenas por la mitad y vacía parte de la pulpa.","Sofríe la cebolla, el pimiento, el tomate y la pulpa de berenjena.","Rellena las mitades y cubre con mozzarella.","Hornea a 190 °C durante 25 minutos y termina con albahaca fresca."],
 nut:{cal:280,prot:12,carb:24,gras:15,fib:8},tags:["vegetariana","saludable"],fecha:"2024-05-06"},

{id:19,nombre:"Tortilla de espinaca y queso",desc:"Tortilla jugosa de huevo con espinaca fresca y queso fundido.",cat:"Comida vegetariana",cats:["Comida vegetariana","Cenas"],pais:"España",img:"1495521821757-a1efb6729352",prep:8,cocc:12,dif:"Fácil",porc:3,cal:4.4,
 ing:[["Huevos",6,"unidades"],["Espinaca fresca",150,"g"],["Queso rallado",100,"g"],["Cebolla",1,"unidad"],["Aceite de oliva",20,"ml"],["Sal",1,"pizca"]],
 pas:["Saltea la cebolla y la espinaca hasta que reduzcan.","Bate los huevos con sal y mezcla con las verduras.","Cuaja la mezcla en una sartén antiadherente a fuego medio.","Añade el queso y dobla la tortilla cuando aún esté jugosa por dentro."],
 nut:{cal:300,prot:22,carb:6,gras:21,fib:2},tags:["vegetariana","alto-proteina"],fecha:"2024-01-16"},

{id:20,nombre:"Salteado de verduras al wok",desc:"Verduras crujientes salteadas a fuego alto con soja, jengibre y sésamo.",cat:"Comida vegana",cats:["Comida vegana","Cenas","Comida asiática"],pais:"China",img:"1512621776951-a57141f2eefd",prep:12,cocc:8,dif:"Fácil",porc:3,cal:4.5,
 ing:[["Brócoli",200,"g"],["Zanahoria",2,"unidades"],["Pimiento rojo",1,"unidad"],["Calabacín",1,"unidad"],["Salsa de soja",40,"ml"],["Jengibre",10,"g"],["Semillas de sésamo",10,"g"]],
 pas:["Corta todas las verduras en trozos del mismo tamaño.","Calienta el wok hasta que humee y añade un poco de aceite.","Saltea las verduras dos minutos, añade el jengibre y la soja.","Retira del fuego cuando estén crujientes y espolvorea sésamo."],
 nut:{cal:190,prot:7,carb:22,gras:8,fib:7},tags:["vegana","vegetariana","saludable","bajo-calorias"],fecha:"2024-06-18"},

{id:21,nombre:"Sopa de lentejas con verduras",desc:"Sopa reconfortante de lentejas con zanahoria, papa y comino.",cat:"Sopas",cats:["Sopas","Cenas"],pais:"España",img:"1547592166-23ac45744acd",prep:10,cocc:35,dif:"Fácil",porc:4,cal:4.6,
 ing:[["Lentejas",250,"g"],["Zanahoria",2,"unidades"],["Papa",2,"unidades"],["Cebolla",1,"unidad"],["Ajo",2,"dientes"],["Pimentón verde",1,"unidad"],["Comino",1,"cucharadita"]],
 pas:["Sofríe la cebolla, el ajo y el pimentón en una olla.","Añade las lentejas, la zanahoria, la papa y el comino.","Cubre con agua o caldo y cocina 30 minutos a fuego medio.","Rectifica la sal y sirve con un chorrito de aceite de oliva."],
 nut:{cal:320,prot:18,carb:48,gras:6,fib:14},tags:["vegana","vegetariana","saludable"],fecha:"2024-02-20"},

{id:22,nombre:"Wrap de pollo y vegetales",desc:"Tortilla de trigo rellena de pollo, vegetales frescos y salsa de yogur.",cat:"Comidas rápidas",cats:["Comidas rápidas","Cenas"],pais:"Estados Unidos",img:"1543339308-43e59d6b73a6",prep:15,cocc:10,dif:"Fácil",porc:4,cal:4.4,
 ing:[["Tortillas de trigo",4,"unidades"],["Pollo cocido",300,"g"],["Lechuga",100,"g"],["Tomate",1,"unidad"],["Zanahoria",1,"unidad"],["Yogur natural",60,"g"],["Limón",1,"unidad"]],
 pas:["Mezcla el yogur con el jugo de limón, sal y pimienta para la salsa.","Corta el pollo en tiras y las verduras en julianas.","Calienta las tortillas y unta la salsa de yogur.","Rellena con el pollo y las verduras y enrolla firmemente."],
 nut:{cal:400,prot:30,carb:38,gras:13,fib:5},tags:["alto-proteina"],fecha:"2024-04-30"},

/* --------------------------- COMIDAS RÁPIDAS --------------------------- */
{id:23,nombre:"Hamburguesa gourmet con cheddar",desc:"Carne jugosa con queso cheddar fundido, cebolla caramelizada y pan brioche.",cat:"Comidas rápidas",cats:["Comidas rápidas"],pais:"Estados Unidos",img:"1568901346375-23c9450c58cd",prep:15,cocc:15,dif:"Media",porc:4,cal:4.8,
 ing:[["Carne molida",500,"g"],["Pan brioche",4,"unidades"],["Cebolla",1,"unidad"],["Queso cheddar",4,"lonchas"],["Tomate",1,"unidad"],["Lechuga",60,"g"],["Mostaza",15,"g"]],
 pas:["Forma cuatro medallones y haz una ligera depresión en el centro.","Carameliza la cebolla a fuego bajo durante 15 minutos.","Sella la carne tres minutos por lado y coloca el cheddar encima para fundir.","Arma la hamburguesa con la lechuga, el tomate y la cebolla caramelizada."],
 nut:{cal:680,prot:40,carb:42,gras:38,fib:3},tags:[],fecha:"2024-05-28"},

{id:24,nombre:"Guacamole y totopos",desc:"Aguacate machacado con limón, cilantro y chile, acompañado de totopos crujientes.",cat:"Comidas rápidas",cats:["Comidas rápidas","Comida mexicana"],pais:"México",img:"1551504734-5ee1c4a1479b",prep:10,cocc:0,dif:"Fácil",porc:4,cal:4.7,
 ing:[["Aguacate",3,"unidades"],["Tomate",1,"unidad"],["Cebolla",1,"unidad"],["Cilantro",20,"g"],["Limón",2,"unidades"],["Chile serrano",1,"unidad"],["Totopos",150,"g"]],
 pas:["Machaca los aguacates con un tenedor dejando algunos trozos.","Incorpora el limón, la cebolla, el tomate, el cilantro y el chile picados.","Rectifica la sal y sirve de inmediato.","Acompaña con totopos de maíz."],
 nut:{cal:260,prot:5,carb:24,gras:18,fib:9},tags:["vegana","vegetariana"],fecha:"2024-03-08"},

{id:25,nombre:"Tacos al pastor",desc:"Tortillas de maíz con cerdo marinado en achiote, piña asada y cilantro.",cat:"Comida mexicana",cats:["Comida mexicana","Comidas rápidas"],pais:"México",img:"1546793665-c74683f339c1",prep:25,cocc:20,dif:"Media",porc:4,cal:4.9,
 ing:[["Carne de cerdo",600,"g"],["Tortillas de maíz",12,"unidades"],["Piña",200,"g"],["Cebolla",1,"unidad"],["Cilantro",20,"g"],["Chile guajillo",3,"unidades"],["Achiote",15,"g"]],
 pas:["Licúa los chiles con el achiote y un poco de vinagre para la marinada.","Marina el cerdo en láminas finas durante al menos una hora.","Asa la carne a fuego alto y dora la piña en la misma plancha.","Sirve sobre tortillas calientes con cebolla, cilantro y piña."],
 nut:{cal:450,prot:30,carb:36,gras:20,fib:4},tags:["tradicional"],fecha:"2024-06-25"},

{id:26,nombre:"Sándwich club de pollo",desc:"Triple piso de pan tostado con pollo, tocineta crujiente y vegetales frescos.",cat:"Comidas rápidas",cats:["Comidas rápidas"],pais:"Estados Unidos",img:"1529042410759-befb1204b468",prep:12,cocc:10,dif:"Fácil",porc:2,cal:4.3,
 ing:[["Pan de molde",6,"rebanadas"],["Pollo cocido",250,"g"],["Tocineta",60,"g"],["Tomate",1,"unidad"],["Lechuga",60,"g"],["Mayonesa",40,"g"]],
 pas:["Tuesta ligeramente las rebanadas de pan.","Fríe la tocineta hasta que esté crujiente y escúrrela.","Unta mayonesa y arma capas con pollo, tomate, lechuga y tocineta.","Cierra el sándwich, asegura con palillos y corta en triángulos."],
 nut:{cal:520,prot:32,carb:40,gras:25,fib:3},tags:[],fecha:"2024-02-14"},

{id:27,nombre:"Quesadillas de queso y champiñones",desc:"Tortillas doradas rellenas de queso fundido y champiñones salteados.",cat:"Comidas rápidas",cats:["Comidas rápidas","Comida mexicana"],pais:"México",img:"1615297928064-24977384d0da",prep:10,cocc:10,dif:"Fácil",porc:4,cal:4.5,
 ing:[["Tortillas de trigo",4,"unidades"],["Queso rallado",200,"g"],["Champiñones",200,"g"],["Cebolla",1,"unidad"],["Mantequilla",20,"g"],["Orégano",1,"cucharadita"]],
 pas:["Saltea los champiñones con la cebolla y el orégano.","Coloca queso y el salteado sobre la mitad de cada tortilla y dobla.","Dora en una sartén con mantequilla hasta que el queso se funda.","Corta en triángulos y sirve caliente."],
 nut:{cal:420,prot:20,carb:34,gras:23,fib:2},tags:["vegetariana"],fecha:"2024-04-12"},

{id:28,nombre:"Bruschettas de tomate y albahaca",desc:"Pan tostado con tomate fresco, albahaca, ajo y un buen aceite de oliva.",cat:"Comidas rápidas",cats:["Comidas rápidas","Comida italiana"],pais:"Italia",img:"1482049016688-2d3e1b311543",prep:10,cocc:5,dif:"Fácil",porc:4,cal:4.4,
 ing:[["Pan baguette",1,"unidad"],["Tomate",3,"unidades"],["Albahaca fresca",20,"g"],["Ajo",2,"dientes"],["Aceite de oliva",30,"ml"],["Sal",1,"pizca"]],
 pas:["Corta el pan en rebanadas y tuéstalo hasta que esté crujiente.","Frota un diente de ajo sobre la superficie caliente.","Mezcla el tomate picado con albahaca, aceite y sal.","Reparte el tomate sobre el pan y sirve de inmediato."],
 nut:{cal:280,prot:8,carb:34,gras:12,fib:3},tags:["vegana","vegetariana"],fecha:"2024-05-09"},

/* --------------------------- PASTAS Y ARROCES -------------------------- */
{id:29,nombre:"Spaghetti a la carbonara",desc:"La receta romana clásica: pasta, yema de huevo, parmesano y tocineta crujiente.",cat:"Pastas",cats:["Pastas","Comida italiana"],pais:"Italia",img:"1621996346565-e3dbc646d9a9",prep:10,cocc:15,dif:"Media",porc:4,cal:4.9,
 ing:[["Spaghetti",400,"g"],["Tocineta",150,"g"],["Huevos",3,"unidades"],["Queso parmesano",80,"g"],["Pimienta negra",1,"cucharadita"],["Sal",1,"pizca"]],
 pas:["Cocina la pasta en agua con sal hasta que esté al dente.","Fríe la tocineta hasta que quede crujiente y retira del fuego.","Bate los huevos con el parmesano y bastante pimienta.","Mezcla la pasta caliente con la tocineta y luego con el huevo, fuera del fuego, para crear una crema."],
 nut:{cal:620,prot:28,carb:72,gras:24,fib:3},tags:[],fecha:"2024-01-25"},

{id:30,nombre:"Lasagna bolognesa",desc:"Capas de pasta con ragú de carne, bechamel cremosa y queso gratinado.",cat:"Pastas",cats:["Pastas","Comida italiana"],pais:"Italia",img:"1551183053-bf91a1d81141",prep:30,cocc:60,dif:"Alta",porc:6,cal:4.8,
 ing:[["Láminas de lasagna",12,"unidades"],["Carne molida",500,"g"],["Tomate triturado",600,"g"],["Cebolla",1,"unidad"],["Zanahoria",1,"unidad"],["Leche",500,"ml"],["Harina",50,"g"],["Queso rallado",200,"g"]],
 pas:["Prepara un ragú con la carne, la cebolla, la zanahoria y el tomate; cocina 40 minutos.","Elabora la bechamel con mantequilla, harina y leche.","Alterna capas de pasta, ragú, bechamel y queso.","Hornea a 190 °C durante 30 minutos y deja reposar antes de cortar."],
 nut:{cal:640,prot:36,carb:55,gras:30,fib:4},tags:[],fecha:"2024-03-14"},

{id:31,nombre:"Penne all'arrabbiata",desc:"Pasta con salsa de tomate, ajo y chile, picante y directa.",cat:"Pastas",cats:["Pastas","Comida italiana"],pais:"Italia",img:"1473093295043-cdd812d0e601",prep:8,cocc:20,dif:"Fácil",porc:4,cal:4.6,
 ing:[["Penne",400,"g"],["Tomate",800,"g"],["Ajo",4,"dientes"],["Chile rojo",2,"unidades"],["Aceite de oliva",40,"ml"],["Perejil fresco",10,"g"]],
 pas:["Sofríe el ajo laminado y el chile en aceite de oliva.","Añade el tomate y cocina 15 minutos hasta que reduzca.","Cocina la pasta al dente y mézclala con la salsa.","Termina con perejil fresco y un chorrito de aceite en crudo."],
 nut:{cal:460,prot:14,carb:78,gras:11,fib:6},tags:["vegana","vegetariana"],fecha:"2024-02-06"},

{id:32,nombre:"Risotto de champiñones",desc:"Arroz cremoso cocinado con caldo, champiñones y parmesano.",cat:"Arroces",cats:["Arroces","Comida italiana"],pais:"Italia",img:"1473093226795-af9932fe5856",prep:15,cocc:30,dif:"Alta",porc:4,cal:4.7,
 ing:[["Arroz arborio",300,"g"],["Champiñones",300,"g"],["Caldo de verduras",1000,"ml"],["Cebolla",1,"unidad"],["Vino blanco",100,"ml"],["Queso parmesano",60,"g"],["Mantequilla",40,"g"]],
 pas:["Sofríe la cebolla y los champiñones en mantequilla.","Añade el arroz y tuesta un minuto; desglasa con el vino blanco.","Agrega el caldo caliente poco a poco, removiendo constantemente.","Fuera del fuego, incorpora el parmesano y un trozo de mantequilla."],
 nut:{cal:520,prot:15,carb:72,gras:18,fib:3},tags:["vegetariana"],fecha:"2024-04-02"},

{id:33,nombre:"Arroz frito con verduras",desc:"Arroz salteado al wok con huevo, verduras y salsa de soja.",cat:"Arroces",cats:["Arroces","Comida asiática"],pais:"China",img:"1603133872878-684f208fb84b",prep:10,cocc:10,dif:"Fácil",porc:4,cal:4.4,
 ing:[["Arroz cocido",600,"g"],["Huevos",2,"unidades"],["Zanahoria",1,"unidad"],["Arvejas",100,"g"],["Cebollín",30,"g"],["Salsa de soja",40,"ml"],["Aceite de sésamo",10,"ml"]],
 pas:["Calienta bien el wok con el aceite de sésamo.","Revuelve los huevos y cuájalos; retira.","Saltea la zanahoria y las arvejas, añade el arroz y la soja.","Incorpora el huevo y el cebollín y sirve de inmediato."],
 nut:{cal:420,prot:13,carb:62,gras:12,fib:4},tags:["vegetariana"],fecha:"2024-05-17"},

/* --------------------------- COLOMBIANAS ------------------------------- */
{id:34,nombre:"Ajiaco santafereño",desc:"Sopa bogotana de tres papas, pollo y guascas, servida con crema y alcaparras.",cat:"Sopas",cats:["Sopas","Comida colombiana"],pais:"Colombia",img:"1585032226651-759b368d7246",prep:20,cocc:60,dif:"Alta",porc:6,cal:4.9,
 ing:[["Pollo en presas",1000,"g"],["Papas criollas",500,"g"],["Papas pastusas",500,"g"],["Mazorca",2,"unidades"],["Guascas",20,"g"],["Crema de leche",100,"ml"],["Alcaparras",30,"g"]],
 pas:["Cocina el pollo con cebolla y mazorca hasta que esté tierno.","Añade las papas y cocina hasta que las criollas se deshagan y espese el caldo.","Incorpora las guascas en los últimos 10 minutos.","Sirve con crema, alcaparras y aguacate."],
 nut:{cal:480,prot:35,carb:45,gras:18,fib:7},tags:["tradicional"],fecha:"2024-01-12"},

{id:35,nombre:"Sancocho de gallina",desc:"Sopa espesa de gallina con yuca, plátano y mazorca, sabor de casa.",cat:"Sopas",cats:["Sopas","Comida colombiana"],pais:"Colombia",img:"1569718212165-3a8278d5f624",prep:20,cocc:80,dif:"Media",porc:6,cal:4.8,
 ing:[["Gallina",1200,"g"],["Yuca",500,"g"],["Plátano verde",2,"unidades"],["Papa",4,"unidades"],["Mazorca",2,"unidades"],["Cilantro",20,"g"],["Cebolla",1,"unidad"]],
 pas:["Cocina la gallina con cebolla y cilantro durante 40 minutos.","Añade la yuca, el plátano y la mazorca.","Incorpora la papa y cocina hasta que todo esté tierno.","Rectifica la sal y sirve con cilantro fresco."],
 nut:{cal:520,prot:38,carb:52,gras:16,fib:8},tags:["tradicional"],fecha:"2024-02-17"},

{id:36,nombre:"Arroz con pollo",desc:"Arroz aromático cocinado con pollo, verduras y color, un clásico de domingo.",cat:"Arroces",cats:["Arroces","Comida colombiana","Pollo"],pais:"Colombia",img:"1512058564366-18510be2db19",prep:15,cocc:35,dif:"Media",porc:4,cal:4.7,
 ing:[["Arroz",400,"g"],["Pollo en presas",700,"g"],["Pimentón",1,"unidad"],["Cebolla",1,"unidad"],["Zanahoria",1,"unidad"],["Arvejas",100,"g"],["Caldo de pollo",800,"ml"]],
 pas:["Sofríe el pollo con cebolla y pimentón hasta dorar.","Añade el arroz y las verduras y mezcla bien.","Vierte el caldo caliente con color y cocina tapado 20 minutos.","Deja reposar cinco minutos antes de servir."],
 nut:{cal:560,prot:34,carb:62,gras:18,fib:4},tags:["tradicional"],fecha:"2024-03-22"},

{id:37,nombre:"Pescado frito con patacón",desc:"Mojarra frita con limón acompañada de patacón crujiente y hogao.",cat:"Pescados y mariscos",cats:["Pescados y mariscos","Comida colombiana"],pais:"Colombia",img:"1467003909585-2f8a72700288",prep:15,cocc:20,dif:"Media",porc:2,cal:4.6,
 ing:[["Mojarra",2,"unidades"],["Plátano verde",3,"unidades"],["Aceite",1000,"ml"],["Limón",2,"unidades"],["Ajo",3,"dientes"],["Sal",1,"cucharadita"]],
 pas:["Marina el pescado con limón, ajo y sal durante 15 minutos.","Fríe el pescado en aceite caliente hasta que esté dorado y crujiente.","Corta el plátano en rodajas gruesas, fríe y aplasta para formar patacones.","Sirve con hogao y rodajas de limón."],
 nut:{cal:610,prot:38,carb:48,gras:30,fib:6},tags:["tradicional"],fecha:"2024-04-09"},

{id:38,nombre:"Arepas de queso",desc:"Arepas asadas con queso fundido dentro, perfectas a cualquier hora.",cat:"Comida colombiana",cats:["Comida colombiana","Desayunos"],pais:"Colombia",img:"1506084868230-bb9d95c24759",prep:10,cocc:12,dif:"Fácil",porc:4,cal:4.5,
 ing:[["Harina de maíz precocida",300,"g"],["Queso campesino rallado",200,"g"],["Agua tibia",350,"ml"],["Sal",1,"cucharadita"],["Mantequilla",20,"g"]],
 pas:["Mezcla la harina con el agua y la sal hasta formar una masa suave.","Incorpora el queso rallado y amasa brevemente.","Forma discos de un centímetro de grosor.","Asa en plancha con mantequilla hasta que doren por ambos lados."],
 nut:{cal:330,prot:13,carb:38,gras:14,fib:2},tags:["vegetariana"],fecha:"2024-01-05"},

/* ------------------------------ SALUDABLES ----------------------------- */
{id:39,nombre:"Bowl de quinoa, aguacate y pollo",desc:"Quinoa esponjosa con pollo a la plancha, aguacate y tomate cherry.",cat:"Comida saludable",cats:["Comida saludable","Almuerzos"],pais:"Perú",img:"1546069901-ba9599a7e63c",prep:15,cocc:20,dif:"Fácil",porc:2,cal:4.8,
 ing:[["Quinoa",150,"g"],["Pechuga de pollo",300,"g"],["Aguacate",1,"unidad"],["Tomate cherry",150,"g"],["Espinaca",80,"g"],["Limón",1,"unidad"],["Aceite de oliva",15,"ml"]],
 pas:["Lava la quinoa y cocínala en agua durante 15 minutos.","Sazona el pollo y ásalo a la plancha; corta en tiras.","Mezcla la quinoa con la espinaca, el tomate y el aguacate.","Adereza con limón y aceite de oliva y corona con el pollo."],
 nut:{cal:460,prot:34,carb:38,gras:18,fib:9},tags:["saludable","alto-proteina"],fecha:"2024-06-04"},

{id:40,nombre:"Ensalada César con pollo",desc:"Lechuga romana con pollo, crotones y aderezo César ligero de yogur.",cat:"Ensaladas",cats:["Ensaladas","Comida saludable"],pais:"México",img:"1540189549336-e6e99c3679fe",prep:15,cocc:12,dif:"Fácil",porc:2,cal:4.6,
 ing:[["Lechuga romana",300,"g"],["Pechuga de pollo",300,"g"],["Pan",2,"rebanadas"],["Queso parmesano",50,"g"],["Yogur natural",80,"g"],["Ajo",1,"diente"],["Limón",1,"unidad"]],
 pas:["Cocina el pollo a la plancha y córtalo en tiras.","Tuesta el pan en cubos para los crotones.","Prepara el aderezo con yogur, ajo, limón y parmesano.","Mezcla la lechuga con el aderezo y corona con pollo y crotones."],
 nut:{cal:390,prot:32,carb:20,gras:20,fib:4},tags:["saludable","alto-proteina"],fecha:"2024-05-11"},

{id:41,nombre:"Ensalada mediterránea de garbanzos",desc:"Garbanzos con pepino, tomate, feta y aceitunas, aliñada con aceite de oliva.",cat:"Ensaladas",cats:["Ensaladas","Comida vegetariana"],pais:"España",img:"1607532941433-304659e8198a",prep:15,cocc:0,dif:"Fácil",porc:3,cal:4.5,
 ing:[["Garbanzos cocidos",300,"g"],["Pepino",1,"unidad"],["Tomate",2,"unidades"],["Cebolla morada",1,"unidad"],["Queso feta",80,"g"],["Aceitunas negras",50,"g"],["Aceite de oliva",25,"ml"]],
 pas:["Enjuaga y escurre los garbanzos.","Corta el pepino, el tomate y la cebolla en trozos pequeños.","Mezcla todo con las aceitunas y el feta desmoronado.","Aliña con aceite de oliva, orégano y una pizca de sal."],
 nut:{cal:350,prot:15,carb:34,gras:17,fib:9},tags:["vegetariana","saludable"],fecha:"2024-03-30"},

{id:42,nombre:"Curry de garbanzos y espinaca",desc:"Guiso aromático de garbanzos y espinaca en leche de coco con especias.",cat:"Comida vegana",cats:["Comida vegana","Comida asiática","Comida vegetariana"],pais:"India",img:"1585937421612-70a008356fbe",prep:12,cocc:25,dif:"Fácil",porc:4,cal:4.8,
 ing:[["Garbanzos cocidos",400,"g"],["Espinaca fresca",200,"g"],["Leche de coco",400,"ml"],["Cebolla",1,"unidad"],["Curry en polvo",20,"g"],["Ajo",3,"dientes"],["Jengibre",10,"g"]],
 pas:["Sofríe la cebolla, el ajo y el jengibre en aceite.","Añade el curry y tuesta las especias un minuto.","Incorpora los garbanzos y la leche de coco; cocina 15 minutos.","Agrega la espinaca al final y cocina hasta que se marchite."],
 nut:{cal:380,prot:14,carb:42,gras:18,fib:11},tags:["vegana","vegetariana","saludable"],fecha:"2024-06-15"},

/* -------------------------------- POSTRES ------------------------------ */
{id:43,nombre:"Tiramisú clásico",desc:"Capas de bizcocho empapado en café y crema de mascarpone con cacao.",cat:"Postres",cats:["Postres","Comida italiana"],pais:"Italia",img:"1571877227200-a0d98ea607e9",prep:30,cocc:0,dif:"Media",porc:8,cal:4.9,
 ing:[["Bizcochos de soletilla",24,"unidades"],["Queso mascarpone",500,"g"],["Café espresso",300,"ml"],["Huevos",4,"unidades"],["Azúcar",100,"g"],["Cacao en polvo",20,"g"]],
 pas:["Bate las yemas con el azúcar hasta blanquear e incorpora el mascarpone.","Monta las claras y mézclalas con movimientos envolventes.","Empapa los bizcochos en café y alterna capas con la crema.","Refrigera al menos cuatro horas y espolvorea cacao antes de servir."],
 nut:{cal:450,prot:9,carb:42,gras:27,fib:1},tags:["vegetariana"],fecha:"2024-02-25"},

{id:44,nombre:"Flan de caramelo",desc:"Postre cremoso de leche y huevo bañado en caramelo dorado.",cat:"Postres",cats:["Postres"],pais:"España",img:"1551024506-0bccd828d307",prep:15,cocc:50,dif:"Media",porc:6,cal:4.6,
 ing:[["Leche",500,"ml"],["Huevos",4,"unidades"],["Azúcar",150,"g"],["Vainilla",1,"cucharadita"],["Agua",60,"ml"]],
 pas:["Prepara el caramelo con el azúcar y el agua y cubre el fondo del molde.","Bate los huevos con la leche y la vainilla sin hacer espuma.","Vierte sobre el molde y cocina a baño maría 50 minutos a 160 °C.","Deja enfriar y desmolda cuando esté firme."],
 nut:{cal:280,prot:9,carb:40,gras:9,fib:0},tags:["vegetariana"],fecha:"2024-01-18"},

{id:45,nombre:"Brownie de chocolate intenso",desc:"Cuadrado húmedo de chocolate con nueces y una superficie ligeramente crujiente.",cat:"Repostería",cats:["Repostería","Postres"],pais:"Estados Unidos",img:"1495147466023-ac5c588e2e94",prep:15,cocc:25,dif:"Media",porc:9,cal:4.8,
 ing:[["Chocolate negro",200,"g"],["Mantequilla",120,"g"],["Azúcar",200,"g"],["Huevos",3,"unidades"],["Harina",120,"g"],["Nueces",80,"g"]],
 pas:["Derrite el chocolate con la mantequilla a baño maría.","Bate los huevos con el azúcar e incorpora el chocolate.","Añade la harina y las nueces con movimientos suaves.","Hornea a 180 °C durante 22 minutos: el centro debe quedar húmedo."],
 nut:{cal:420,prot:7,carb:46,gras:24,fib:3},tags:["vegetariana"],fecha:"2024-04-15"},

{id:46,nombre:"Torta de zanahoria con nueces",desc:"Bizcocho húmedo de zanahoria con canela y nueces picadas.",cat:"Repostería",cats:["Repostería"],pais:"Estados Unidos",img:"1578985545062-69928b1d9587",prep:20,cocc:40,dif:"Media",porc:10,cal:4.5,
 ing:[["Zanahoria rallada",300,"g"],["Harina",250,"g"],["Azúcar",200,"g"],["Huevos",3,"unidades"],["Aceite",150,"ml"],["Canela",1,"cucharadita"],["Nueces",80,"g"]],
 pas:["Bate los huevos con el azúcar y el aceite.","Incorpora la harina, la canela y la zanahoria rallada.","Añade las nueces y mezcla hasta integrar.","Hornea a 180 °C durante 40 minutos y verifica con un palillo."],
 nut:{cal:380,prot:6,carb:48,gras:18,fib:2},tags:["vegetariana"],fecha:"2024-05-02"},

/* -------------------------------- BEBIDAS ------------------------------ */
{id:47,nombre:"Limonada de coco",desc:"Bebida cremosa y refrescante de limón con leche de coco.",cat:"Bebidas",cats:["Bebidas"],pais:"Colombia",img:"1556679343-c7306c1976bc",prep:10,cocc:0,dif:"Fácil",porc:4,cal:4.7,
 ing:[["Limones",8,"unidades"],["Leche de coco",200,"ml"],["Agua",500,"ml"],["Azúcar",60,"g"],["Hielo",200,"g"]],
 pas:["Exprime los limones y cuela el jugo.","Licúa el jugo con la leche de coco, el agua y el azúcar.","Añade hielo y licúa hasta que quede espumosa.","Sirve de inmediato en vasos altos."],
 nut:{cal:180,prot:2,carb:26,gras:8,fib:1},tags:["vegana","vegetariana"],fecha:"2024-06-08"},

{id:48,nombre:"Agua fresca de sandía",desc:"Bebida ligera de sandía natural con un toque de limón.",cat:"Bebidas",cats:["Bebidas"],pais:"México",img:"1553530666-ba11a7da3888",prep:8,cocc:0,dif:"Fácil",porc:4,cal:4.4,
 ing:[["Sandía",800,"g"],["Agua",400,"ml"],["Limón",2,"unidades"],["Azúcar",40,"g"],["Hielo",150,"g"]],
 pas:["Retira las semillas de la sandía y córtala en cubos.","Licúa con el agua y el jugo de limón.","Cuela si se desea una textura más fina y endulza al gusto.","Sirve muy fría con hielo."],
 nut:{cal:90,prot:1,carb:22,gras:0,fib:1},tags:["vegana","vegetariana","bajo-calorias"],fecha:"2024-05-24"},

{id:49,nombre:"Smoothie verde detox",desc:"Batido de espinaca, piña y jengibre con agua de coco y chía.",cat:"Bebidas",cats:["Bebidas","Comida saludable"],pais:"Estados Unidos",img:"1505252585461-04db1eb84625",prep:8,cocc:0,dif:"Fácil",porc:2,cal:4.3,
 ing:[["Espinaca fresca",80,"g"],["Piña",200,"g"],["Banano",1,"unidad"],["Jengibre",10,"g"],["Agua de coco",250,"ml"],["Chía",10,"g"]],
 pas:["Lava la espinaca y corta la piña y el banano.","Licúa todo con el agua de coco y el jengibre.","Añade la chía y deja reposar dos minutos.","Sirve inmediatamente para aprovechar los nutrientes."],
 nut:{cal:160,prot:4,carb:32,gras:2,fib:6},tags:["vegana","vegetariana","saludable","bajo-calorias"],fecha:"2024-06-20"},

{id:50,nombre:"Café helado con canela",desc:"Espresso frío con leche, hielo y un aroma cálido de canela.",cat:"Bebidas",cats:["Bebidas"],pais:"Colombia",img:"1461023058943-07fcbe16d735",prep:6,cocc:4,dif:"Fácil",porc:2,cal:4.2,
 ing:[["Café espresso",120,"ml"],["Leche",200,"ml"],["Canela en rama",1,"unidad"],["Azúcar",20,"g"],["Hielo",150,"g"]],
 pas:["Prepara el espresso y déjalo enfriar.","Infusiona la canela en la leche tibia durante tres minutos.","Mezcla el café con la leche y el azúcar.","Sirve sobre hielo y termina con canela molida."],
 nut:{cal:120,prot:4,carb:16,gras:4,fib:0},tags:["vegetariana","bajo-calorias"],fecha:"2024-02-09"},

/* ---------------------- PESCADOS, ASIA Y OTROS ------------------------- */
{id:51,nombre:"Ceviche peruano",desc:"Pescado blanco marinado en limón con cebolla roja, ají y cilantro.",cat:"Pescados y mariscos",cats:["Pescados y mariscos","Almuerzos"],pais:"Perú",img:"1553621042-f6e147245754",prep:20,cocc:0,dif:"Media",porc:4,cal:4.9,
 ing:[["Pescado blanco fresco",500,"g"],["Limones",8,"unidades"],["Cebolla roja",1,"unidad"],["Ají limo",1,"unidad"],["Cilantro",20,"g"],["Camote cocido",1,"unidad"],["Maíz tostado",100,"g"]],
 pas:["Corta el pescado en cubos y sazona con sal.","Marina en jugo de limón durante cinco minutos.","Incorpora la cebolla en julianas, el ají y el cilantro.","Sirve con camote y maíz tostado."],
 nut:{cal:240,prot:28,carb:18,gras:5,fib:3},tags:["alto-proteina","saludable"],fecha:"2024-04-27"},

{id:52,nombre:"Camarones al ajillo",desc:"Camarones salteados en aceite de oliva con ajo laminado y guindilla.",cat:"Pescados y mariscos",cats:["Pescados y mariscos","Cenas"],pais:"España",img:"1562565652-a0d8f0c59eb4",prep:10,cocc:8,dif:"Fácil",porc:3,cal:4.7,
 ing:[["Camarones",500,"g"],["Ajo",6,"dientes"],["Aceite de oliva",60,"ml"],["Guindilla",1,"unidad"],["Perejil fresco",15,"g"],["Limón",1,"unidad"]],
 pas:["Calienta el aceite con el ajo laminado y la guindilla.","Añade los camarones y saltea dos minutos por lado.","Retira del fuego cuando estén rosados.","Espolvorea perejil y sirve con limón."],
 nut:{cal:300,prot:30,carb:4,gras:18,fib:0},tags:["alto-proteina"],fecha:"2024-03-11"},

{id:53,nombre:"Sushi de salmón y aguacate",desc:"Rollos de arroz avinagrado con salmón fresco, aguacate y alga nori.",cat:"Comida asiática",cats:["Comida asiática","Cenas"],pais:"Japón",img:"1579871494447-9811cf80d66c",prep:35,cocc:15,dif:"Alta",porc:4,cal:4.8,
 ing:[["Arroz para sushi",300,"g"],["Salmón fresco",250,"g"],["Aguacate",1,"unidad"],["Alga nori",4,"hojas"],["Vinagre de arroz",40,"ml"],["Azúcar",20,"g"],["Wasabi",5,"g"]],
 pas:["Cocina el arroz y aliña con vinagre y azúcar mientras aún está tibio.","Extiende el arroz sobre el alga nori dejando un borde libre.","Coloca tiras de salmón y aguacate y enrolla con la esterilla.","Corta en piezas de dos centímetros con un cuchillo húmedo."],
 nut:{cal:340,prot:18,carb:44,gras:10,fib:2},tags:[],fecha:"2024-06-30"},

{id:54,nombre:"Ramen de pollo",desc:"Caldo aromático de pollo con fideos, huevo marinado y cebollín.",cat:"Sopas",cats:["Sopas","Comida asiática"],pais:"Japón",img:"1569718212165-3a8278d5f624",prep:20,cocc:45,dif:"Alta",porc:4,cal:4.7,
 ing:[["Fideos ramen",200,"g"],["Caldo de pollo",1200,"ml"],["Pollo",300,"g"],["Huevos",2,"unidades"],["Cebollín",30,"g"],["Salsa de soja",40,"ml"],["Jengibre",10,"g"]],
 pas:["Cocina el caldo con jengibre y soja durante 30 minutos.","Cocina el pollo y córtalo en láminas.","Prepara los huevos marinados en soja durante al menos 20 minutos.","Sirve el caldo con los fideos, el pollo, el huevo y el cebollín."],
 nut:{cal:520,prot:32,carb:58,gras:16,fib:4},tags:["alto-proteina"],fecha:"2024-05-31"},

{id:55,nombre:"Bife de chorizo a la parrilla",desc:"Corte argentino a la parrilla con sal gruesa y chimichurri fresco.",cat:"Carnes",cats:["Carnes","Cenas"],pais:"Argentina",img:"1544025162-d76694265947",prep:15,cocc:15,dif:"Media",porc:4,cal:4.9,
 ing:[["Bife de chorizo",600,"g"],["Sal gruesa",10,"g"],["Pimienta negra",1,"cucharadita"],["Chimichurri",60,"ml"],["Aceite",15,"ml"]],
 pas:["Retira la carne de la nevera 20 minutos antes de cocinar.","Calienta la parrilla hasta que esté muy caliente.","Sella el bife cuatro minutos por lado para un punto medio.","Deja reposar cinco minutos y sirve con chimichurri."],
 nut:{cal:610,prot:46,carb:2,gras:46,fib:0},tags:["alto-proteina"],fecha:"2024-04-21"},

{id:56,nombre:"Feijoada brasileña",desc:"Guiso contundente de frijoles negros con costilla, chorizo y tocino.",cat:"Carnes",cats:["Carnes","Almuerzos"],pais:"Brasil",img:"1565557623262-b51c2513a641",prep:25,cocc:90,dif:"Alta",porc:6,cal:4.6,
 ing:[["Frijoles negros",400,"g"],["Costilla de cerdo",300,"g"],["Chorizo",200,"g"],["Tocino",100,"g"],["Cebolla",1,"unidad"],["Ajo",4,"dientes"],["Laurel",2,"hojas"]],
 pas:["Remoja los frijoles desde la noche anterior.","Dora la costilla, el chorizo y el tocino.","Añade la cebolla, el ajo y los frijoles con agua.","Cocina a fuego bajo 90 minutos hasta que el caldo espese."],
 nut:{cal:680,prot:38,carb:40,gras:40,fib:14},tags:["tradicional"],fecha:"2024-02-13"},

{id:57,nombre:"Bibimbap de verduras",desc:"Arroz coreano con verduras salteadas, huevo y salsa gochujang.",cat:"Comida asiática",cats:["Comida asiática","Comida vegetariana"],pais:"Corea del Sur",img:"1590301157890-4810ed352733",prep:20,cocc:20,dif:"Media",porc:2,cal:4.6,
 ing:[["Arroz cocido",300,"g"],["Zanahoria",1,"unidad"],["Espinaca",150,"g"],["Champiñones",150,"g"],["Huevos",2,"unidades"],["Gochujang",30,"g"],["Sésamo",10,"g"]],
 pas:["Saltea por separado la zanahoria, la espinaca y los champiñones.","Cocina los huevos con la yema tierna.","Sirve el arroz en un bol y distribuye las verduras en sectores.","Corona con el huevo, la salsa gochujang y el sésamo."],
 nut:{cal:480,prot:16,carb:70,gras:14,fib:8},tags:["vegetariana"],fecha:"2024-06-27"}
];

/* --------------------------- CATEGORÍAS --------------------------- */
const CATEGORIAS = [
  {n:"Desayunos",img:"1533089860892-a7c6f0a88666",d:"Comienza el día con energía."},
  {n:"Almuerzos",img:"1504674900247-0877df9cc836",d:"El plato central de la jornada."},
  {n:"Cenas",img:"1414235077428-338989a2e8c0",d:"Ligeras, cálidas y reconfortantes."},
  {n:"Comidas rápidas",img:"1568901346375-23c9450c58cd",d:"Sabrosas en menos de 30 minutos."},
  {n:"Pastas",img:"1621996346565-e3dbc646d9a9",d:"Italianas y contemporáneas."},
  {n:"Carnes",img:"1544025162-d76694265947",d:"Cortes y guisos con carácter."},
  {n:"Pollo",img:"1516100882582-96c3a05fe590",d:"Versátil, jugoso y siempre rendidor."},
  {n:"Pescados y mariscos",img:"1467003909585-2f8a72700288",d:"Frescura del mar a la mesa."},
  {n:"Sopas",img:"1547592180-85f173990554",d:"Cuchara, caldo y calma."},
  {n:"Ensaladas",img:"1540189549336-e6e99c3679fe",d:"Frescas, coloridas y completas."},
  {n:"Arroces",img:"1603133872878-684f208fb84b",d:"Granos que sostienen cualquier plato."},
  {n:"Comida colombiana",img:"1504674900247-0877df9cc836",d:"Tradición de costa, sierra y selva."},
  {n:"Comida mexicana",img:"1565299585323-38d6b0865b47",d:"Picante, color y alegría."},
  {n:"Comida italiana",img:"1551183053-bf91a1d81141",d:"Sencillez que se convierte en arte."},
  {n:"Comida asiática",img:"1579871494447-9811cf80d66c",d:"Técnica, aroma y equilibrio."},
  {n:"Postres",img:"1571877227200-a0d98ea607e9",d:"El final feliz de cada comida."},
  {n:"Repostería",img:"1495147466023-ac5c588e2e94",d:"Hornear es pura satisfacción."},
  {n:"Bebidas",img:"1556679343-c7306c1976bc",d:"Jugos, batidos y refrescos."},
  {n:"Comida saludable",img:"1512621776951-a57141f2eefd",d:"Nutrición sin renunciar al sabor."},
  {n:"Comida vegetariana",img:"1540420773420-3366772f4999",d:"Verduras como protagonistas."},
  {n:"Comida vegana",img:"1585937421612-70a008356fbe",d:"100 % de origen vegetal."}
];

/* ----------------------------- PAÍSES ----------------------------- */
const PAISES = [
  {n:"Colombia",img:"1585032226651-759b368d7246",d:"Tres regiones, mil sopas y un amor profundo por la arepa y el plátano.",platos:["Bandeja paisa","Ajiaco","Sancocho"]},
  {n:"México",img:"1565299585323-38d6b0865b47",d:"Maíz, chile y una tradición culinaria declarada Patrimonio de la Humanidad.",platos:["Tacos al pastor","Chilaquiles","Guacamole"]},
  {n:"Italia",img:"1551183053-bf91a1d81141",d:"La cocina de la sencillez perfecta: producto, técnica y tiempo.",platos:["Carbonara","Lasagna","Tiramisú"]},
  {n:"España",img:"1544025162-d76694265947",d:"Tapas, arroces y una cultura de compartir alrededor de la mesa.",platos:["Camarones al ajillo","Tortilla","Flan"]},
  {n:"Francia",img:"1600891964092-4316c288032e",d:"La escuela clásica de las salsas y el equilibrio de sabores.",platos:["Estofado al vino","Salmón al limón","Crema de calabaza"]},
  {n:"Estados Unidos",img:"1568901346375-23c9450c58cd",d:"Fusión constante y clásicos que dieron la vuelta al mundo.",platos:["Hamburguesa","Brownie","Pancakes"]},
  {n:"Japón",img:"1579871494447-9811cf80d66c",d:"Precisión, estacionalidad y respeto absoluto por el ingrediente.",platos:["Sushi","Ramen"]},
  {n:"China",img:"1603133872878-684f208fb84b",d:"Técnicas de wok, texturas y un equilibrio milenario.",platos:["Arroz frito","Salteado de verduras"]},
  {n:"Perú",img:"1553621042-f6e147245754",d:"Uno de los grandes destinos gastronómicos del continente.",platos:["Ceviche","Bowl de quinoa"]},
  {n:"Argentina",img:"1432139555190-58524dae6a55",d:"La parrilla como institución social y cultural.",platos:["Bife de chorizo"]},
  {n:"Brasil",img:"1565557623262-b51c2513a641",d:"Alegría, diversidad regional y guisos generosos.",platos:["Feijoada"]},
  {n:"India",img:"1585937421612-70a008356fbe",d:"Especias tostadas, currys y una cocina profundamente aromática.",platos:["Curry de garbanzos"]},
  {n:"Tailandia",img:"1490645935967-10de6ba17061",d:"El equilibrio perfecto entre dulce, ácido, salado y picante.",platos:["Smoothie bowl de mango"]},
  {n:"Corea del Sur",img:"1590301157890-4810ed352733",d:"Fermentados, verduras y platos que se comparten.",platos:["Bibimbap"]}
];
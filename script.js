// Arreglo de datos local con tus productos (categorías asignadas para el filtro)
const productos = [
    {
        id: 1,
        titulo: "Vaso térmico de acero inoxidable con manija y sorbete de color borgoña o vino, con un diseño similar a los termos tipo Quencher de gran capacidad.",
        categoria: "termos",
        descripcion: "El objeto seleccionado es un vaso térmico de acero inoxidable con manija y sorbete de color borgoña o vino, con un diseño similar a los termos tipo Quencher de gran capacidad.",
        precio: 65000,
        imagen: "fotos/termos/t1.jpg"
    },
    {
        id: 2,
        titulo: "Termo de acero inoxidable de 1 litro en color negro mate con manija lateral y un vaso complementario",
        categoria: "termos",
        descripcion: "Caja decorativa con tazas personalizadas, dulces artesanales y tarjeta de felicitación.",
        precio: 120000,
        imagen: "fotos/termos/t2.jpg"
    },
    {
        id: 3,
        titulo: "Set matero de acero inoxidable de doble pared en color verde azulado, que incluye un termo con manija lateral plegable y un mate pequeño a juego.",
        categoria: "termos",
        descripcion: "Hoppie térmico grabado a láser con nombre de egresado y porta diploma de cuero.",
        precio: 120000,
        imagen: "fotos/termos/t3.jpg"
    },
    {
        id: 4,
        titulo: "Set de termo de acero inoxidable con manija lateral y un mate a juego, ambos acabados en un elegante color rojo mate.",
        categoria: "termos",
        descripcion: "Bolígrafo metálico, jarro térmico y portagafete personalizado con marca corporativa.",
        precio: 120000,
        imagen: "fotos/termos/t4.jpg"
    },
    {
        id: 5,
        titulo: "Set de termo de acero inoxidable con manija y mate integrado en colores fucsia y gris.",
        categoria: "termos",
        descripcion: "Termo para mate.",
        precio: 120000,
        imagen: "fotos/termos/t5.jpg"
    },
    {
        id: 6,
        titulo: "Termo azul de acero inoxidable con mango rebatible y un mate a juego.",
        categoria: "termos",
        descripcion: "Termo para mate.",
        precio: 120000,
        imagen: "fotos/termos/t6.jpg"
    },
    {
        id: 7,
        titulo: "Termo de acero inoxidable de 1300 ml en color negro con diseño 2 en 1 que incluye tapa redonda utilizable como mate y su respectiva bombilla.",
        categoria: "termos",
        descripcion: "Termo para mate.",
        precio: 90000,
        imagen: "fotos/termos/t7.jpg"
    },
    {
        id: 8,
        titulo: "mate listo o termo bola 3 en 1 en color lila, que incluye una manija lateral y una bombilla integrada.",
        categoria: "termos",
        descripcion: "Termo para mate.",
        precio: 90000,
        imagen: "fotos/termos/t8.jpg"
    },
    {
        id: 9,
        titulo: "El producto seleccionado es un kit de tereré o mate de acero inoxidable en color rosa que incluye un termo con manija y un recipiente pequeño con bombilla.",
        categoria: "termos",
        descripcion: "Termo para mate.",
        precio: 110000,
        imagen: "fotos/termos/t9.jpg"
    },
    {
        id: 10,
        titulo: "Set de termo galón negro de acero inoxidable con asa ergonómica, mate y bombilla.",
        categoria: "termos",
        descripcion: "Termo para mate.",
        precio: 110000,
        imagen: "fotos/termos/t10.jpg"
    },
    {
        id: 11,
        titulo: "Termo térmico de acero inoxidable de color blanco con manija lateral y un pequeño recipiente o tapa tipo taza con bombilla.",
        categoria: "termos",
        descripcion: "Termo para mate.",
        precio: 110000,
        imagen: "fotos/termos/t11.jpg"
    },
    {
        id: 12,
        titulo: "Kit de termo de acero inoxidable color celeste con asa ergonómica, acompañado de un recipiente pequeño tipo guampa o mate y una bombilla metálica.",
        categoria: "termos",
        descripcion: "Termo para mate.",
        precio: 110000,
        imagen: "fotos/termos/t12.jpg"
    },
    {
        id: 13,
        titulo: "Combo de jarra térmica roja de acero inoxidable con manija roja, acompañado de una guampa y una bombilla a juego.",
        categoria: "termos",
        descripcion: "Termo para mate.",
        precio: 110000,
        imagen: "fotos/termos/t13.jpg"
    },
    {
        id: 14,
        titulo: "Jarra térmica de acero inoxidable en color negro con mango lateral, parte de un set para tereré que incluye un vaso a juego y una bombilla.",
        categoria: "termos",
        descripcion: "Termo para mate.",
        precio: 110000,
        imagen: "fotos/termos/t14.jpg"
    },
    {
        id: 15,
        titulo: "Kit de tereré que incluye una jarra térmica grande de color lila con manija, un vaso térmico pequeño (guampa) y una bombilla.",
        categoria: "termos",
        descripcion: "Termo para mate.",
        precio: 110000,
        imagen: "fotos/termos/t15.jpg"
    },
    {
        id: 16,
        titulo: "Jarra térmica de acero inoxidable con asa en tono rosado, de un estilo similar a los recipientes térmicos grandes tipo Stanley.",
        categoria: "termos",
        descripcion: "Termo para mate.",
        precio: 110000,
        imagen: "fotos/termos/t16.jpg"
    },
    {
        id: 17,
        titulo: "Kit de tereré de acero inoxidable en color azul marino, que incluye un termo con manija lateral retráctil, una guampa y una bombilla metálica.",
        categoria: "termos",
        descripcion: "Termo para mate.",
        precio: 110000,
        imagen: "fotos/termos/t17.jpg"
    },
    {
        id: 18,
        titulo: "Vasos térmicos de acero inoxidable con manija (conocidos comúnmente como hoppies o tumblers), personalizados con grabados de personajes animados y espacio para un nombre.",
        categoria: "termos",
        descripcion: "Termo para mate.",
        precio: 85000,
        imagen: "fotos/termos/t18.jpg"
    },
    {
        id: 19,
        titulo: "Vasos térmicos de acero inoxidable con asa y espacio para personalización de nombre, con diseños grabados de Minnie Mouse en color blanco y de Spider-Man en color rojo",
        categoria: "termos",
        descripcion: "Termo para mate.",
        precio: 85000,
        imagen: "fotos/termos/t19.jpg"
    },
    {
        id: 20,
        titulo: "Set de termo galón azul marino de acero inoxidable con asa ergonómica, mate y bombilla.",
        categoria: "termos",
        descripcion: "Termo para mate.",
        precio: 110000,
        imagen: "fotos/termos/t20.jpg"
    },
    {
        id: 21,
        titulo: "Kit matero de acero inoxidable que incluye un termo estampado de 1 litro con media manija y pico sebador, acompañado de un mate matero de 160 ml a juego.",
        categoria: "termos",
        descripcion: "Termo para mate.",
        precio: 85000,
        imagen: "fotos/termos/t21.jpg"
    },
    {
        id: 22,
        titulo: "Termo de un litro con media manija y un mate a juego , decorado con un estampado de rosas y flores en tonos morados o lilas.",
        categoria: "termos",
        descripcion: "Termo para mate.",
        precio: 85000,
        imagen: "fotos/termos/t22.jpg"
    },
    {
        id: 23,
        titulo: "Set de tereré o mate estilo Stanley en color blanco que incluye un termo con manija, un termo con bomba o dispensador de 2.5 litros, un mate y un vaso con soporte.",
        categoria: "termos",
        descripcion: "Termo para mate.",
        precio: 245000,
        imagen: "fotos/termos/t23.jpg"
    },
    {
        id: 24,
        titulo: "Termo de acero inoxidable de diseño bicolor rojo y gris con manija rebatible y tapa que funciona como mate o taza.",
        categoria: "termos",
        descripcion: "Termo para mate.",
        precio: 95000,
        imagen: "fotos/termos/t24.jpg"
    },
    {
        id: 25,
        titulo: "Juego de termo y guampa Stanley en tono granate que incluye un práctico soporte lateral con recipiente y bombillas.",
        categoria: "termos",
        descripcion: "Termo para mate.",
        precio: 125000,
        imagen: "fotos/termos/t25.jpg"
    },
    {
        id: 26,
        titulo: "Perfume masculino Rasasi Hawas Ice Eau de Parfum (100 ml)",
        categoria: "perfumes",
        descripcion: "Termo para mate.",
        precio: 185000,
        imagen: "fotos/perfumes/p1.jpg"
    },
    {
        id: 27,
        titulo: "Perfume Rasasi Hawas Tropical Eau de Parfum de 100 ml",
        categoria: "perfumes",
        descripcion: "Termo para mate.",
        precio: 185000,
        imagen: "fotos/perfumes/p2.jpg"
    },
    {
        id: 28,
        titulo: "Perfume Rasasi Hawas London Eau de Parfum de 100 ml",
        categoria: "perfumes",
        descripcion: "Termo para mate.",
        precio: 185000,
        imagen: "fotos/perfumes/p3.jpg"
    },
    {
        id: 29,
        titulo: "Perfume unisex Lattafa Khamrah Dukhan Eau de Parfum de 100 ml",
        categoria: "perfumes",
        descripcion: "Termo para mate.",
        precio: 165000,
        imagen: "fotos/perfumes/p4.jpg"
    },
    {
        id: 30,
        titulo: "Perfume Lattafa Khamrah Qahwa, un Eau de Parfum unisex de 100 ml",
        categoria: "perfumes",
        descripcion: "Termo para mate.",
        precio: 165000,
        imagen: "fotos/perfumes/p5.jpg"
    },
    {
        id: 31,
        titulo: "Perfume Lattafa Khamrah Dukhan, una fragancia unisex de la familia oriental especiada en presentación de 100 ml.",
        categoria: "perfumes",
        descripcion: "Termo para mate.",
        precio: 165000,
        imagen: "fotos/perfumes/p7.jpg"
    },
    {
        id: 32,
        titulo: "Perfume Afnan 9 PM Night Out, una fragancia unisex de 100 ml.",
        categoria: "perfumes",
        descripcion: "Termo para mate.",
        precio: 340000,
        imagen: "fotos/perfumes/p8.jpg"
    },
    {
        id: 33,
        titulo: "Perfume Lattafa Yara Candy Eau de Parfum de 100 ml.",
        categoria: "perfumes",
        descripcion: "Termo para mate.",
        precio: 165000,
        imagen: "fotos/perfumes/p9.jpg"
    },
    {
        id: 34,
        titulo: "Perfume Glacier Bold Eau de Parfum de la marca Maison Alhambra de 100 ml",
        categoria: "perfumes",
        descripcion: "Termo para mate.",
        precio: 130000,
        imagen: "fotos/perfumes/p10.jpg"
    },
    {
        id: 35,
        titulo: "Perfume Mallow Madness de la línea Give Me Gourmand de Lattafa , un Eau de Parfum de 75 ml",
        categoria: "perfumes",
        descripcion: "Termo para mate.",
        precio: 245000,
        imagen: "fotos/perfumes/p11.jpg"
    },
    {
        id: 36,
        titulo: "Perfume Lattafa The Kingdom Eau de Parfum para hombre de 100 ml",
        categoria: "perfumes",
        descripcion: "Termo para mate.",
        precio: 195000,
        imagen: "fotos/perfumes/p12.jpg"
    },
    {
        id: 37,
        titulo: "Perfume Lattafa Fakhar Rose Eau de Parfum de 100 ml",
        categoria: "perfumes",
        descripcion: "Termo para mate.",
        precio: 210000,
        imagen: "fotos/perfumes/p13.jpg"
    },
    {
        id: 38,
        titulo: "Perfume unisex Lattafa Bade'e Al Oud Honor & Glory en presentación de 100 ml",
        categoria: "perfumes",
        descripcion: "Termo para mate.",
        precio: 155000,
        imagen: "fotos/perfumes/p14.jpg"
    },
    {
        id: 39,
        titulo: "Perfume lattafa Bade'e Al Oud Oud For Glory, un Eau de Parfum (EDP) unisex de 100 ml",
        categoria: "perfumes",
        descripcion: "perfume",
        precio: 155000,
        imagen: "fotos/perfumes/p15.jpg"
    },
    {
        id: 40,
        titulo: "Perfume unisex Lattafa Sherif Eau de Parfum de 100 ml",
        categoria: "perfumes",
        descripcion: "Termo para mate.",
        precio: 155000,
        imagen: "fotos/perfumes/p16.jpg"
    },
    {
        id: 41,
        titulo: "Perfume Lattafa Niche Emarati Khalid Eau de Parfum de 80 ml",
        categoria: "perfumes",
        descripcion: "perfume.",
        precio: 245000,
        imagen: "fotos/perfumes/p17.jpg"
    },
    {
        id: 42,
        titulo: "Perfume Lattafa Khamrah Waha unisex 100 ml",
        categoria: "perfumes",
        descripcion: "perfume.",
        precio: 350000,
        imagen: "fotos/perfumes/p6.jpg"
    },
    {
        id: 43,
        titulo: "Perfume Lattafa Al Noble Ameer, un Eau de Parfum unisex de 100 ml",
        categoria: "perfumes",
        descripcion: "Termo para mate.",
        precio: 185000,
        imagen: "fotos/perfumes/p19.jpg"
    },
    {
        id: 44,
        titulo: "Perfume Armaf Club de Nuit Intense Man, una fragancia masculina de 105 ml",
        categoria: "perfumes",
        descripcion: "Termo para mate.",
        precio: 285000,
        imagen: "fotos/perfumes/p20.jpg"
    },
    {
        id: 45,
        titulo: "Perfume Maison Alhambra Victorioso Nero Eau de Parfum, una fragancia masculina de 100 ml",
        categoria: "perfumes",
        descripcion: "Termo para mate.",
        precio: 165000,
        imagen: "fotos/perfumes/p21.jpg"
    },
    {
        id: 46,
        titulo: "Perfume Maison Alhambra Delilah Blanc Eau de Parfum de 100 ml",
        categoria: "perfumes",
        descripcion: "Termo para mate.",
        precio: 185000,
        imagen: "fotos/perfumes/p22.jpg"
    },
    {
        id: 47,
        titulo: "Perfume Durrat Al Aroos Eau de Parfum de la marca árabe Al Wataniah, en su presentación de 85 ml",
        categoria: "perfumes",
        descripcion: "Termo para mate.",
        precio: 165000,
        imagen: "fotos/perfumes/p23.jpg"
    },
    {
        id: 48,
        titulo: "Perfume Lattafa Pride Kashan, un perfume unisex de 100 ml que pertenece a la familia olfativa amaderada",
        categoria: "perfumes",
        descripcion: "Termo para mate.",
        precio: 170000,
        imagen: "fotos/perfumes/p24.jpg"
    },
    {
        id: 49,
        titulo: "Perfume Lattafa Give Me Gourmand Berry On Top en su presentación de Eau de Parfum de 75 ml.",
        categoria: "perfumes",
        descripcion: "Termo para mate.",
        precio: 245000,
        imagen: "fotos/perfumes/p25.jpg"
    },
    {
        id: 50,
        titulo: "Perfume masculino Lattafa Asad Elixir en su presentación de 100 ml",
        categoria: "perfumes",
        descripcion: "Termo para mate.",
        precio: 210000,
        imagen: "fotos/perfumes/p26.jpg"
    },
    {
        id: 51,
        titulo: "Vaso térmico verde personalizado con tapa y una botella de cerveza Amstel dentro de una caja de regalo.",
        categoria: "fechas",
        descripcion: "set de dia especial",
        precio: 60000,
        imagen: "fotos/fechas/e1.jpg"
    },
   
    {
        id: 52,
        titulo: "Caja de regalo personalizada para el Día del Padre que incluye un vaso térmico blanco de acero inoxidable con grabado láser y una botella de bebida.",
        categoria: "fechas",
        descripcion: "set de dia especial",
        precio: 60000,
        imagen: "fotos/fechas/e2.jpg"
    },
    
    {
        id: 54,
        titulo: "Vaso térmico de acero inoxidable en color negro mate con un grabado láser personalizado para papá, incluye cerveza.",
        categoria: "fechas",
        descripcion: "set de dia especial",
        precio: 60000,
        imagen: "fotos/fechas/e4.jpg"
    },
     {
        id: 53,
        titulo: "Set de regalo con un termo y tazas térmicas de acero inoxidable en color negro mate, personalizado con la frase Súper Mami",
        categoria: "fechas",
        descripcion: "set de dia especial",
        precio: 55000,
        imagen: "fotos/fechas/e3.jpg"
    },
    {
        id: 55,
        titulo: "Vaso térmico de color rojo cuenta con una tapa transparente y la frase Mamá necesita café grabada en letras blancas.",
        categoria: "fechas",
        descripcion: "set de dia especial",
        precio: 45000,
        imagen: "fotos/fechas/e5.jpg"
    },
    {
        id: 56,
        titulo: "Caja de regalo incluye un vaso térmico negro grabado con la frase Super Mami y una caja de café instantáneo Nescafé Moka.",
        categoria: "fechas",
        descripcion: "set de dia especial",
        precio: 55000,
        imagen: "fotos/fechas/e6.jpg"
    },
    {
        id: 57,
        titulo: "Termo de acero inoxidable en color negro mate con manija lateral y un diseño grabado en láser que dice Feliz Día Abuela",
        categoria: "fechas",
        descripcion: "set de dia especial",
        precio: 115000,
        imagen: "fotos/fechas/e7.jpg"
    },
    {
        id: 58,
        titulo: "Neceseres de cuero sintético con asa lateral y un bolsillo frontal con cierre, disponibles en varios tonos como negro, azul, marrón y camel.",
        categoria: "fechas",
        descripcion: "set de dia especial",
        precio: 45000,
        imagen: "fotos/fechas/e8.jpg"
    },
    {
        id: 59,
        titulo: "Set de regalo personalizado con un termo negro de acero inoxidable con grabado láser y un kit de hierbas, presentado en una bolsa rosa con ventana.",
        categoria: "fechas",
        descripcion: "set de dia especial",
        precio: 125000,
        imagen: "fotos/fechas/e9.jpg"
    },
    {
        id: 60,
        titulo: "Vasos térmicos de acero inoxidable personalizados con diseños temáticos para papá",
        categoria: "fechas",
        descripcion: "set de dia especial",
        precio: 45000,
        imagen: "fotos/fechas/e10.jpg"
    },
    {
        id: 76,
        titulo: "reloj analógico para caballero Q&Q con brazalete de metal plateado y esfera en color azul o negro.",
        categoria: "reloj",
        descripcion: "reloj",
        precio: 215000,
        imagen: "fotos/reloj/r1.jpg"
    },
    {
        id: 77,
        titulo: "El reloj de pulsera Q&Q de acero inoxidable de la región seleccionada cuenta con una elegante esfera azul brillante con números arábigos blancos.",
        categoria: "reloj",
        descripcion: "reloj",
        precio: 160000,
        imagen: "fotos/reloj/r2.jpg"
    },
    {
        id: 78,
        titulo: "Reloj modelo análogo para caballero de la marca Q&Q en color dorado con pulso de acero inoxidable.",
        categoria: "reloj",
        descripcion: "reloj",
        precio: 260000,
        imagen: "fotos/reloj/r3.jpg"
    },
    {
        id: 79,
        titulo: "Reloj de pulsera para hombre de la marca Q&Q con acabado totalmente en color negro",
        categoria: "reloj",
        descripcion: "reloj",
        precio: 235000,
        imagen: "fotos/reloj/r4.jpg"
    },
    {
        id: 80,
        titulo: "Reloj analógico Q&Q para hombre en color negro con un diseño deportivo estilo buzo y bisel graduado.",
        categoria: "reloj",
        descripcion: "reloj",
        precio: 240000,
        imagen: "fotos/reloj/r5.jpg"
    },
    {
        id: 81,
        titulo: "Reloj analógico para mujer de la marca Q&Q en tono negro oscuro, que destaca por su distintivo bisel circular decorado con brillantes pedrerías alrededor de la esfera.",
        categoria: "reloj",
        descripcion: "reloj",
        precio: 125000,
        imagen: "fotos/reloj/r6.jpg"
    },
    {
        id: 82,
        titulo: "Reloj Q&Q C40A-008PY , un modelo analógico para dama con caja plateada y correa de cuero sintético marrón.",
        categoria: "reloj",
        descripcion: "reloj",
        precio: 140000,
        imagen: "fotos/reloj/r7.jpg"
    },
    {
        id: 83,
        titulo: "Reloj modelo Q&Q C223J004Y para dama, una pieza analógica que combina un estilo clásico con detalles brillantes.",
        categoria: "reloj",
        descripcion: "reloj",
        precio: 170000,
        imagen: "fotos/reloj/r8.jpg"
    },
    {
        id: 84,
        titulo: "Relojes análogos de la marca Q&Q destacan por sus elegantes cajas doradas combinadas con esferas blancas de números arábigos y correas de cuero intercambiables en tonos clásico y marrón.",
        categoria: "reloj",
        descripcion: "reloj",
        precio: 140000,
        imagen: "fotos/reloj/r9.jpg"
    },
    {
        id: 85,
        titulo: "Relojes analógicos para hombre de la marca Q&Q cuentan con una elegante caja y pulsera de acero inoxidable con esferas clásicas en tonos negro y azul.",
        categoria: "reloj",
        descripcion: "reloj",
        precio: 160000,
        imagen: "fotos/reloj/r10.jpg"
    },
    {
        id: 86,
        titulo: "Reloj modelo análogo Q&Q de la marca Q&Q, con esfera blanca y una correa de pulso de cuero sintético negro.",
        categoria: "reloj",
        descripcion: "reloj",
        precio: 140000,
        imagen: "fotos/reloj/r11.jpg"
    },
    {
        id: 87,
        titulo: "Reloj analógico para mujer de la marca Q&Q, modelo bitono en tonos plateado y dorado con incrustaciones de strass alrededor de la esfera y el brazalete.",
        categoria: "reloj",
        descripcion: "reloj",
        precio: 290000,
        imagen: "fotos/reloj/r12.jpg"
    },
    {
        id: 88,
        titulo: "Reloj seleccionado es el modelo Q&Q QZ65J201Y, un reloj analógico para mujer con caja redonda de 30 mm y esfera plateada decorada con marcadores de piedras brillantes.",
        categoria: "reloj",
        descripcion: "reloj",
        precio: 155000,
        imagen: "fotos/reloj/r13.jpg"
    },
    {
        id: 89,
        titulo: "Reloj Q&Q para mujer de estilo clásico con caja cuadrada de metal plateado y una correa de eslabones en tono bicolor (plateado y dorado).",
        categoria: "reloj",
        descripcion: "reloj",
        precio: 270000,
        imagen: "fotos/reloj/r14.jpg"
    },
    {
        id: 90,
        titulo: "Reloj para mujer de la marca Q&Q, modelo C35A-007PY, que destaca por su acabado en tono oro rosa (rose gold) con correa de malla metálica ajustable.",
        categoria: "reloj",
        descripcion: "reloj",
        precio: 270000,
        imagen: "fotos/reloj/r15.jpg"
    },
    {
        id: 91,
        titulo: "Set de joyería de plata presenta un collar con dije de corazón y aretes a juego con pedrería brillante.",
        categoria: "joyas",
        descripcion: "cadena",
        precio: 140000,
        imagen: "fotos/joyas/j1.jpg"
    },
    {
        id: 92,
        titulo: "Pulsera de plata con dijes de tréboles de cuatro hojas en color rojo, inspirada en el clásico diseño Alhambra.",
        categoria: "joyas",
        descripcion: "cadena",
        precio: 136000,
        imagen: "fotos/joyas/j2.jpg"
    },
    {
        id: 93,
        titulo: "Collar de plata con un dije en forma de trébol de tres hojas con una perla central y pequeños cristales brillantes incrustados.",
        categoria: "joyas",
        descripcion: "cadena",
        precio: 160000,
        imagen: "fotos/joyas/j3.jpg"
    },
    {
        id: 94,
        titulo: "Collar de plata con un dije en forma de corazón esmaltado con los colores de la bandera de Paraguay.",
        categoria: "joyas",
        descripcion: "cadena",
        precio: 160000,
        imagen: "fotos/joyas/j4.jpg"
    },
    {
        id: 95,
        titulo: "Collar y aretes de plata con dijes de luna y estrella adornados con pequeños circones brillantes.",
        categoria: "joyas",
        descripcion: "cadena",
        precio: 160000,
        imagen: "fotos/joyas/j5.jpg"
    },
    {
        id: 96,
        titulo: "Collares con dijes colgantes de plata con detalles de piedras y grabados.",
        categoria: "joyas",
        descripcion: "cadena",
        precio: 85000,
        imagen: "fotos/joyas/j6.jpg"
    },
    {
        id: 97,
        titulo: "Collar dorado con un dije en forma de tulipán que tiene detalles en verde y circonitas, presentado en una tarjeta con un mensaje.",
        categoria: "joyas",
        descripcion: "cadena",
        precio: 30000,
        imagen: "fotos/joyas/j7.jpg"
    },
    {
        id: 98,
        titulo: "Collar dorado con un dije en forma de tulipán, que incluye una piedra blanca en el capullo y circonitas verdes en las hojas.",
        categoria: "joyas",
        descripcion: "cadena",
        precio: 30000,
        imagen: "fotos/joyas/j8.jpg"
    },
    {
        id: 99,
        titulo: "Conjunto de pendientes de aro finos de plata de ley en múltiples tamaños graduales",
        categoria: "joyas",
        descripcion: "cadena",
        precio: 310000,
        imagen: "fotos/joyas/j9.jpg"
    },
    {
        id: 100,
        titulo: "Pulseras de cadena de acero dorado con detalles de circonitas cúbicas y dijes variados, incluyendo un árbol de la vida, mariposas, una letra y elementos geométricos.",
        categoria: "joyas",
        descripcion: "cadena",
        precio: 45000,
        imagen: "fotos/joyas/j10.jpg"
    },
    {
        id: 101,
        titulo: "Anillos de diseño moderno en tono dorado, destacando el modelo izquierdo con una esfera lisa y otra con incrustaciones.",
        categoria: "joyas",
        descripcion: "cadena",
        precio: 45000,
        imagen: "fotos/joyas/j11.jpg"
    },
    {
        id: 102,
        titulo: "Anillos dorados con detalles de pedrería y diseños variados, incluyendo un anillo con una piedra central verde en forma de corazón.",
        categoria: "joyas",
        descripcion: "cadena",
        precio: 40000,
        imagen: "fotos/joyas/j12.jpg"
    },
    {
        id: 103,
        titulo: "Set de anillos celestiales de sol y luna brillante",
        categoria: "joyas",
        descripcion: "cadena",
        precio: 45000,
        imagen: "fotos/joyas/j13.jpg"
    },
    {
        id: 104,
        titulo: "anillos de plata con diseños variados: uno con símbolo de infinito, otro con forma de flor con detalles centrales dorados y pequeños cristales, y uno con una gema azul ovalada rodeada por un halo de pequeñas piedras brillantes.",
        categoria: "joyas",
        descripcion: "cadena",
        precio: 90000,
        imagen: "fotos/joyas/j14.jpg"
    },
    {
        id: 105,
        titulo: "Anillo de plata con una piedra central de corte princesa en tono rojizo o granate y un engaste pavé de pequeñas circonitas en la banda.",
        categoria: "joyas",
        descripcion: "cadena",
        precio: 65000,
        imagen: "fotos/joyas/j15.jpg"
    }
];

// --- DOM CONTENT LOADED & RENDERIZADO INICIAL ---
document.addEventListener('DOMContentLoaded', () => {
    if (typeof productos !== 'undefined') {
        renderizarProductos(productos);
    }
});

// --- FUNCIÓN PARA RENDERIZAR LOS PRODUCTOS EN LA GRILLA ---
function renderizarProductos(lista) {
    const catalogGrid = document.getElementById('catalog-grid');
    if (!catalogGrid) return;

    catalogGrid.innerHTML = '';

    if (lista.length === 0) {
        catalogGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #64748b; padding: 2rem;">No se encontraron productos.</p>';
        return;
    }

    lista.forEach(prod => {
        const card = document.createElement('div');
        card.className = 'product-card';
        
        card.onclick = () => abrirModal(prod.titulo);

        const precioFormateado = prod.precio.toLocaleString('es-PY');
        const badgeDescuentoHtml = prod.descuento 
            ? `<div class="discount-badge">${prod.descuento}</div>` 
            : '';

        card.innerHTML = `
            <div class="product-image-container">
                ${badgeDescuentoHtml}
                <img src="${prod.imagen}" alt="${prod.titulo}">
            </div>
            <div class="product-info">
                <span class="product-title">${prod.titulo}</span>
                <div class="price-container">
                    <div class="price-main">
                        <span class="current-price">Gs. ${precioFormateado}</span>
                    </div>
                </div>
            </div>
        `;

        catalogGrid.appendChild(card);
    });
}

// --- BÚSQUEDA EN TIEMPO REAL CON DESPLAZAMIENTO ---
const searchInputId = document.getElementById('search-input');
const searchInputClass = document.querySelector('.search-box input');
const activeSearchInput = searchInputId || searchInputClass;

function ejecutarBusqueda() {
    if (!activeSearchInput) return;
    const texto = activeSearchInput.value.toLowerCase().trim();
    
    const filtrados = productos.filter(p => 
        p.titulo.toLowerCase().includes(texto) || 
        p.categoria.toLowerCase().includes(texto)
    );
    
    renderizarProductos(filtrados);

    if (texto.length > 0) {
        const seccionProductos = document.getElementById('catalog-grid') || document.querySelector('.section-title');
        if (seccionProductos) {
            seccionProductos.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }
}

if (activeSearchInput) {
    activeSearchInput.addEventListener('input', ejecutarBusqueda);
    activeSearchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            ejecutarBusqueda();
        }
    });
}

function filtrarProductos() {
    ejecutarBusqueda();
}

// --- FILTRADO POR CATEGORÍA ---
function filtrarPorCategoria(categoria) {
    if (categoria === 'todos' || !categoria) {
        renderizarProductos(productos);
    } else {
        const filtrados = productos.filter(p => p.categoria.toLowerCase() === categoria.toLowerCase());
        renderizarProductos(filtrados);
    }
    
    const seccionProductos = document.getElementById('catalog-grid');
    if (seccionProductos) {
        seccionProductos.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// --- LÓGICA DEL CARRITO, MODAL Y SELECTOR DE CANTIDAD ---
let carrito = [];

function abrirModal(tituloProducto) {
    const producto = productos.find(p => p.titulo === tituloProducto);
    if (!producto) return;

    const modal = document.getElementById('product-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalImg = document.getElementById('modal-img');
    const modalPrice = document.getElementById('modal-price');
    const modalCantidad = document.getElementById('modal-cantidad');
    const btnAddCart = document.getElementById('btn-add-cart');

    if (modalTitle) modalTitle.innerText = producto.titulo;
    if (modalImg) modalImg.src = producto.imagen;
    if (modalPrice) modalPrice.innerText = `Gs. ${producto.precio.toLocaleString('es-PY')}`;
    
    // Reiniciar siempre el contador a 1 cada vez que se abre el modal
    if (modalCantidad) modalCantidad.value = 1;

    cotizarProducto(producto.titulo);

    if (btnAddCart) {
        btnAddCart.onclick = () => {
            const cantidadSeleccionada = parseInt(modalCantidad ? modalCantidad.value : 1) || 1;
            agregarAlCarrito(producto, cantidadSeleccionada);
            cerrarModal();
            toggleCarrito(); 
        };
    }

    if (modal) {
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden'; 
    }
}

// Función para sumar o restar cantidad en el modal
function cambiarCantidadModal(cambio) {
    const input = document.getElementById('modal-cantidad');
    if (!input) return;
    let valorActual = parseInt(input.value) || 1;
    valorActual += cambio;
    if (valorActual < 1) valorActual = 1; // Evita valores menores a 1
    input.value = valorActual;
}

// --- RELLENAR FORMULARIO DE COTIZACIÓN ---
function cotizarProducto(titulo) {
    const textarea = document.getElementById('mensaje');
    if (textarea) {
        textarea.value = `Hola, me interesa cotizar el siguiente producto: ${titulo}`;
    }
}

// --- ENVÍO DE CONSULTA POR WHATSAPP ---
function enviarConsultaWhatsApp(event) {
    event.preventDefault();
    const nombreInput = document.getElementById('nombre');
    const mensajeInput = document.getElementById('mensaje');
    
    const nombre = nombreInput ? nombreInput.value : 'Cliente';
    const mensaje = mensajeInput ? mensajeInput.value : '';
    const telefono = "595992497214";
    
    const textoFinal = `Hola, mi nombre es ${nombre}. ${mensaje}`;
    const url = `https://wa.me/${telefono}?text=${encodeURIComponent(textoFinal)}`;
    window.open(url, '_blank');
}

// --- CERRAR MODAL ---
function cerrarModal() {
    const modal = document.getElementById('product-modal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto'; 
    }
}

function agregarAlCarrito(producto, cantidad) {
    const index = carrito.findIndex(item => item.titulo === producto.titulo);
    if (index > -1) {
        carrito[index].cantidad += cantidad;
    } else {
        carrito.push({ ...producto, cantidad: cantidad });
    }
    actualizarContadorCarrito();
    renderizarCarrito();
}

function eliminarDelCarrito(titulo) {
    carrito = carrito.filter(item => item.titulo !== titulo);
    actualizarContadorCarrito();
    renderizarCarrito();
}

function actualizarContadorCarrito() {
    const contador = document.getElementById('cart-count');
    const totalItems = carrito.reduce((sum, item) => sum + item.cantidad, 0);
    if (contador) contador.innerText = totalItems;
}

function renderizarCarrito() {
    const container = document.getElementById('cart-items');
    const totalContainer = document.getElementById('cart-total');
    if (!container) return;

    if (carrito.length === 0) {
        container.innerHTML = `<p style="text-align: center; color: var(--text-muted); margin-top: 2rem;">Tu carrito está vacío.</p>`;
        if (totalContainer) totalContainer.innerText = 'Gs. 0';
        return;
    }

    let totalGeneral = 0;
    container.innerHTML = carrito.map(item => {
        const subtotal = item.precio * item.cantidad;
        totalGeneral += subtotal;
        return `
            <div class="cart-item" style="display: flex; justify-content: space-between; align-items: center; background: #f8fafc; padding: 0.8rem; border-radius: 8px; margin-bottom: 0.5rem; gap: 10px;">
                <div class="cart-item-info" style="flex-grow: 1;">
                    <div style="font-weight: 700; font-size: 0.8rem; text-transform: uppercase; color: #1e293b;">${item.titulo}</div>
                    <div style="color: var(--price-red); font-weight: 700; font-size: 0.85rem;">Gs. ${item.precio.toLocaleString('es-PY')} x ${item.cantidad}</div>
                </div>
                <button onclick="eliminarDelCarrito('${item.titulo}')" style="background: none; border: none; color: var(--price-red); cursor: pointer; font-size: 1.1rem;" title="Eliminar">🗑️</button>
            </div>
        `;
    }).join('');

    if (totalContainer) {
        totalContainer.innerText = `Gs. ${totalGeneral.toLocaleString('es-PY')}`;
    }
}

function toggleCarrito() {
    const drawer = document.getElementById('cart-drawer');
    if (drawer) {
        if (drawer.style.display === 'none' || drawer.style.display === '') {
            drawer.style.display = 'flex';
            renderizarCarrito();
        } else {
            drawer.style.display = 'none';
        }
    }
}

function enviarCarritoWhatsApp() {
    if (carrito.length === 0) {
        alert('Tu carrito está vacío.');
        return;
    }

    const telefono = "595992497214";
    let mensaje = "Hola, me gustaría realizar el siguiente pedido:\n\n";
    
    let totalGeneral = 0;
    carrito.forEach((item, index) => {
        const subtotal = item.precio * item.cantidad;
        totalGeneral += subtotal;
        mensaje += `${index + 1}. *${item.titulo}* (Cant: ${item.cantidad}) - Gs. ${subtotal.toLocaleString('es-PY')}\n`;
    });

    mensaje += `\n*Total a pagar: Gs. ${totalGeneral.toLocaleString('es-PY')}*`;

    const url = `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`;
    window.open(url, '_blank');
}
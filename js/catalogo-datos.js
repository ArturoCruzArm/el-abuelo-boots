// Lista del catálogo. La usan la página (js/catalogo.js) y el PDF (herramientas/catalogo_pdf.py).
// Cada modelo: clave, fotos en img/botas, nombre en español, nombre en inglés.
// "corte" esconde letreros de la foto: arriba, abajo o ambos.
const CATALOGO = [
  {"es": "Pitón", "en": "Python", "modelos": [
    {"clave": "PIT-01", "fotos": ["piton-9"], "es": "Botín natural", "en": "Natural ankle boot"},
    {"clave": "PIT-02", "fotos": ["piton-10", "piton-11"], "es": "Botín café oscuro", "en": "Dark brown ankle boot"},
    {"clave": "PIT-03", "fotos": ["piton-1"], "es": "Botín natural claro", "en": "Light natural ankle boot"},
    {"clave": "PIT-04", "fotos": ["piton-8"], "es": "Natural con tubo bordado", "en": "Natural with stitched shaft"},
    {"clave": "PIT-05", "fotos": ["piton-2"], "es": "Negro con rojo", "en": "Black and red"},
    {"clave": "PIT-06", "fotos": ["piton-3"], "es": "Miel con tubo café", "en": "Honey with brown shaft"},
    {"clave": "PIT-07", "fotos": ["piton-4"], "es": "Café mate", "en": "Matte brown"},
    {"clave": "PIT-08", "fotos": ["piton-5"], "es": "Negro mate", "en": "Matte black"},
    {"clave": "PIT-09", "fotos": ["piton-6"], "es": "Natural blanco", "en": "Natural white"},
    {"clave": "PIT-10", "fotos": ["piton-7"], "es": "Café oscuro brillante", "en": "Glossy dark brown"},
    {"clave": "PIT-11", "fotos": ["kids-1"], "es": "Natural para niño", "en": "Natural, kids"}
  ]},
  {"es": "Cocodrilo", "en": "Crocodile", "modelos": [
    {"clave": "COC-01", "fotos": ["cocodrilo-1"], "corte": "arriba", "es": "Miel", "en": "Honey"},
    {"clave": "COC-02", "fotos": ["cocodrilo-2"], "es": "Verde con tubo bordado", "en": "Green with stitched shaft"},
    {"clave": "COC-03", "fotos": ["cocodrilo-3"], "es": "Café oscuro", "en": "Dark brown"},
    {"clave": "COC-04", "fotos": ["cocodrilo-4"], "corte": "arriba", "es": "Miel claro", "en": "Light honey"},
    {"clave": "COC-05", "fotos": ["cocodrilo-5"], "es": "Hueso", "en": "Bone"},
    {"clave": "COC-06", "fotos": ["cocodrilo-6"], "es": "Café rojizo", "en": "Reddish brown"},
    {"clave": "COC-07", "fotos": ["dama-1"], "corte": "arriba", "es": "Hueso para dama", "en": "Bone, women's"}
  ]},
  {"es": "Avestruz", "en": "Ostrich", "modelos": [
    {"clave": "AVE-01", "fotos": ["avestruz-1"], "corte": "arriba", "es": "Café con tubo claro", "en": "Brown with light shaft"},
    {"clave": "AVE-02", "fotos": ["avestruz-2"], "es": "Amarillo con tubo negro", "en": "Yellow with black shaft"},
    {"clave": "AVE-03", "fotos": ["avestruz-3"], "corte": "arriba", "es": "Hueso con bordado miel", "en": "Bone with honey stitching"},
    {"clave": "AVE-04", "fotos": ["avestruz-4"], "es": "Gris con tubo negro", "en": "Gray with black shaft"},
    {"clave": "AVE-05", "fotos": ["avestruz-5"], "corte": "arriba", "es": "Café rojizo con tubo bordado", "en": "Reddish brown with stitched shaft"},
    {"clave": "AVE-06", "fotos": ["avestruz-6"], "es": "Hueso con tubo bordado", "en": "Bone with stitched shaft"},
    {"clave": "AVE-07", "fotos": ["avestruz-8"], "es": "Negro brillante", "en": "Glossy black"}
  ]},
  {"es": "Pirarucú", "en": "Pirarucu (arapaima)", "modelos": [
    {"clave": "PIR-01", "fotos": ["pirarucu-1"], "es": "Negro", "en": "Black"},
    {"clave": "PIR-02", "fotos": ["pirarucu-2"], "es": "Negro con flores bordadas", "en": "Black with embroidered flowers"},
    {"clave": "PIR-03", "fotos": ["pirarucu-5"], "corte": "abajo", "es": "Negro con blanco", "en": "Black and white"},
    {"clave": "PIR-04", "fotos": ["kids-2"], "corte": "abajo", "es": "Negro para niño", "en": "Black, kids"}
  ]},
  {"es": "Mantarraya", "en": "Stingray", "modelos": [
    {"clave": "MAN-01", "fotos": ["mantarraya-5", "mantarraya-4"], "es": "Negra de punta fina, con brillos", "en": "Black, pointed toe, with sparkle"},
    {"clave": "MAN-02", "fotos": ["mantarraya-1"], "es": "Con diamante y costura", "en": "Diamond with side stitching"},
    {"clave": "MAN-03", "fotos": ["mantarraya-2"], "es": "Botín negro con diamante", "en": "Black ankle boot with diamond"},
    {"clave": "MAN-04", "fotos": ["mantarraya-3"], "corte": "arriba", "es": "Negra lisa", "en": "Smooth black"}
  ]},
  {"es": "Bordadas", "en": "Embroidered", "alto": true, "modelos": [
    {"clave": "BOR-01", "fotos": ["bordadas-1", "bordadas-2"], "es": "Rosas rojas", "en": "Red roses"},
    {"clave": "BOR-02", "fotos": ["bordadas-3", "bordadas-4"], "es": "Negra con brillos", "en": "Black with sparkle"},
    {"clave": "BOR-03", "fotos": ["bordadas-5", "bordadas-6"], "es": "Textura gruesa, tubo bordado", "en": "Heavy grain, stitched shaft"},
    {"clave": "BOR-04", "fotos": ["dama-2"], "corte": "arriba", "es": "Café con flores de colores", "en": "Brown with colored flowers"},
    {"clave": "BOR-05", "fotos": ["dama-3"], "corte": "ambos", "es": "Negra con flores blancas", "en": "Black with white flowers"}
  ]},
  {"es": "Pelo de vaca", "en": "Hair-on cowhide", "modelos": [
    {"clave": "PEL-01", "fotos": ["pelo-de-vaca-1"], "es": "Completa, blanco con negro", "en": "Full cowhide, white and black"},
    {"clave": "PEL-02", "fotos": ["pelo-de-vaca-2"], "corte": "arriba", "es": "Pinta con tubo negro", "en": "Speckled with black shaft"},
    {"clave": "PEL-03", "fotos": ["pelo-de-vaca-3"], "es": "Blanca con manchas negras", "en": "White with black spots"},
    {"clave": "PEL-04", "fotos": ["pelo-de-vaca-4"], "corte": "ambos", "es": "Negra con manchas blancas", "en": "Black with white spots"},
    {"clave": "PEL-05", "fotos": ["pelo-de-vaca-5"], "corte": "arriba", "es": "Pinta para joven", "en": "Speckled, youth"}
  ]},
  {"es": "Crazy y petatillo", "en": "Crazy horse and woven", "modelos": [
    {"clave": "CLA-01", "fotos": ["clasicas-1"], "es": "Petatillo café, tubo bordado", "en": "Brown woven, stitched shaft"},
    {"clave": "CLA-02", "fotos": ["clasicas-10"], "es": "Botín de petatillo café", "en": "Brown woven ankle boot"},
    {"clave": "CLA-03", "fotos": ["clasicas-2"], "corte": "arriba", "es": "Botín de petatillo negro", "en": "Black woven ankle boot"},
    {"clave": "CLA-04", "fotos": ["pirarucu-6"], "es": "Petatillo negro, tubo labrado", "en": "Black woven, tooled shaft"},
    {"clave": "CLA-05", "fotos": ["clasicas-9"], "es": "Botín liso café", "en": "Smooth brown ankle boot"},
    {"clave": "CLA-06", "fotos": ["clasicas-4"], "es": "Negra con tubo bordado", "en": "Black with stitched shaft"},
    {"clave": "CLA-07", "fotos": ["clasicas-5"], "es": "Café con punta bordada", "en": "Brown with stitched toe"},
    {"clave": "CLA-08", "fotos": ["clasicas-6"], "es": "Café claro con punta bordada", "en": "Light brown with stitched toe"},
    {"clave": "CLA-09", "fotos": ["clasicas-7"], "corte": "arriba", "es": "Café con bordado blanco", "en": "Brown with white stitching"},
    {"clave": "CLA-10", "fotos": ["clasicas-8"], "es": "Negra alta con bordado blanco", "en": "Tall black with white stitching"}
  ]},
  {"es": "Suelas", "en": "Soles", "suelas": true, "modelos": [
    {"clave": "SUE-01", "fotos": ["suela-1"], "es": "Roja con nuestro sello", "en": "Red with our stamp"},
    {"clave": "SUE-02", "fotos": ["suela-2"], "es": "Negra con tacos", "en": "Black with round lugs"},
    {"clave": "SUE-03", "fotos": ["suela-3"], "es": "Negra con rojo", "en": "Black and red"},
    {"clave": "SUE-04", "fotos": ["suela-4"], "es": "Negra con grabado", "en": "Black with embossed pattern"}
  ]}
];

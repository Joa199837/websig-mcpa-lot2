// ===== Réglages (normalement rien à changer) =====
const URL_WMS = '/wms';
const VERSION_WMS = '1.3.0';
const TOLERANCE_CLIC = 10;
const ANTI_CACHE = Date.now();
console.log('version avec marqueur volant');

// ===== La carte et son fond =====
const carte = L.map('carte').setView([46.6, 2.4], 6);
const fonds = {};
fonds['OpenStreetMap'] = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
maxZoom: 19,
attribution: '&copy; contributeurs OpenStreetMap'
});
fonds['OpenStreetMap'].addTo(carte);
fonds['Aucun fond'] = L.layerGroup();

// ===== Fabriquer une adresse de requête WMS =====
function urlWms(parametres) {
const p = new URLSearchParams({ SERVICE: 'WMS', VERSION: VERSION_WMS, ...parametres });
return URL_WMS + '?' + p.toString();
}

// ===== Ajouter une couche WMS et la noter dans le registre =====
const couchesWms = {};
function ajouterCoucheWms(nom, titre, interrogeable) {
const couche = L.tileLayer.wms(URL_WMS, {
layers: nom,
styles: '',
format: 'image/png',
transparent: true,
version: VERSION_WMS,
tileSize: 512,
tiled: true,
_v: ANTI_CACHE
});
couche.addTo(carte);
couchesWms[nom] = { couche: couche, titre: titre, interrogeable: interrogeable };
}

// ===== Lire la liste des couches publiées par QGIS Server =====
async function chargerCouches() {
const reponse = await fetch(urlWms({ REQUEST: 'GetCapabilities', _v: ANTI_CACHE }));
if (!reponse.ok) throw new Error('QGIS Server a répondu ' + reponse.status);
const xml = new DOMParser().parseFromString(await reponse.text(), 'text/xml');
const erreur = xml.getElementsByTagName('ServiceException')[0] || xml.getElementsByTagName('ServerException')[0];
if (erreur) throw new Error(erreur.textContent.trim());
const service = xml.getElementsByTagName('Service')[0];
const titreService = service.getElementsByTagName('Title')[0];
if (titreService) {
document.getElementById('titre').textContent = titreService.textContent;
document.title = titreService.textContent;
}
const elements = Array.from(xml.getElementsByTagName('Layer')).reverse();
for (const el of elements) {
const enfants = Array.from(el.children);
const nom = enfants.find(e => e.localName === 'Name');
const titre = enfants.find(e => e.localName === 'Title');
const estUnGroupe = enfants.some(e => e.localName === 'Layer');
if (estUnGroupe || !nom) continue;
ajouterCoucheWms(nom.textContent, titre ? titre.textContent : nom.textContent,
el.getAttribute('queryable') === '1');
}
const emprise = xml.getElementsByTagName('EX_GeographicBoundingBox')[0];
if (emprise) {
const val = n => parseFloat(emprise.getElementsByTagName(n)[0].textContent);
carte.fitBounds([[val('southBoundLatitude'), val('westBoundLongitude')],
[val('northBoundLatitude'), val('eastBoundLongitude')]]);
}
}

// ===== Légende : une image par couche affichée =====
function majLegende() {
const zone = document.getElementById('legende');
zone.innerHTML = '';
for (const nom of Object.keys(couchesWms).reverse()) {
if (!carte.hasLayer(couchesWms[nom].couche)) continue;
const img = document.createElement('img');
img.src = urlWms({ REQUEST: 'GetLegendGraphic', LAYER: nom, FORMAT: 'image/png',
TRANSPARENT: 'true', _v: ANTI_CACHE });
img.alt = 'Légende : ' + couchesWms[nom].titre;
zone.appendChild(img);
}
}

// ===== Sélecteur de couches, échelle, légende =====
function construireInterface() {
const superposees = {};
for (const nom of Object.keys(couchesWms).reverse()) {
superposees[couchesWms[nom].titre] = couchesWms[nom].couche;
}
L.control.layers(fonds, superposees, { collapsed: false }).addTo(carte);
L.control.scale({ imperial: false }).addTo(carte);
carte.on('overlayadd overlayremove', majLegende);
majLegende();
document.getElementById('statut').textContent = Object.keys(couchesWms).length + ' couche(s) publiée(s)';
}

// ===== Popups : attributs des objets cliqués =====
function echapper(valeur) {
const div = document.createElement('div');
div.textContent = (valeur === null || valeur === undefined) ? '' : String(valeur);
return div.innerHTML;
}

carte.on('click', async function (evenement) {
const noms = Object.keys(couchesWms).reverse().filter(
nom => couchesWms[nom].interrogeable && carte.hasLayer(couchesWms[nom].couche));
if (noms.length === 0) return;
const taille = carte.getSize();
const so = carte.options.crs.project(carte.getBounds().getSouthWest());
const ne = carte.options.crs.project(carte.getBounds().getNorthEast());
const pixel = carte.latLngToContainerPoint(evenement.latlng);
const url = urlWms({
REQUEST: 'GetFeatureInfo', LAYERS: noms.join(','), QUERY_LAYERS: noms.join(','),
STYLES: '', CRS: 'EPSG:3857', BBOX: [so.x, so.y, ne.x, ne.y].join(','),
WIDTH: taille.x, HEIGHT: taille.y, I: Math.round(pixel.x), J: Math.round(pixel.y),
INFO_FORMAT: 'application/json', FEATURE_COUNT: 10, WITH_GEOMETRY: 'false',
FI_POINT_TOLERANCE: TOLERANCE_CLIC, FI_LINE_TOLERANCE: TOLERANCE_CLIC, FI_POLYGON_TOLERANCE: 0
});
const reponse = await fetch(url);
const resultat = await reponse.json();
if (!resultat.features || resultat.features.length === 0) return;
let html = '';
for (const objet of resultat.features) {
const nomCouche = String(objet.id).split('.')[0];
const titre = couchesWms[nomCouche] ? couchesWms[nomCouche].titre : nomCouche;
html += '<b>' + echapper(titre) + '</b><table>';
for (const [champ, valeur] of Object.entries(objet.properties)) {
html += '<tr><th>' + echapper(champ) + '</th><td>' + echapper(valeur) + '</td></tr>';
}
html += '</table>';
}
L.popup({ maxHeight: 300 }).setLatLng(evenement.latlng).setContent(html).openOn(carte);
});


// ===== Démarrage =====
chargerCouches()
.then(construireInterface)
.catch(function (erreur) {
document.getElementById('statut').textContent = 'QGIS Server ne répond pas : ' + erreur.message;
});

// ===== ajout d'un marker pour simuler "proche de vous" =====
const volant = L.marker([49.299, -0.075],{
    draggable: true,
    title: "vous êtes ici"
})
.addTo(carte)
.bindPopup("Vous êtes ici")
.openPopup();

const perimetre = L.circle(volant.getLatLng(),{
    radius: 500,
    color: 'blue',
    fillOpacity: 0.2,
    interactive: false
})
.addTo(carte);

volant.on('drag', function(){
    perimetre.setLatLng(volant.getLatLng());
});
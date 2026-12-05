# websig-mcpa-lot2

Notre premier prompt via Claude : 
Écris moi un prompt propre en te basant sur celui-ci :
Je suis étudiant et j'ai pour tâche de créer un WebSIG via QGIS qui montrera la répartition des hôtels dans une région de France.
Je doit utiliser les outils pgAdmin en postgres ainsi que Leaflet et apache.
Rédige moi un .pdf tutoriel, pas à pas, qui explique chaque étape et décrit le fonctionnement de tout les outils utilisés, si tu utilises du code détail le également.
l'intégralité du projet devra être en local sur un seul ordinateur car je n'ai pas accès à un serveur distant à utiliser comme BDD.
Attention, je veux un didactiel qui m'explique comment utiliser ces outils et les mettre en place dans le projet sous format .PDF
Je ne veux pas que tu execute ce prompt, mais que tu me le réécrives afin que je te le demande dans une nouvelle discussion et partir d'une base propre.

Voici sa réponse : 
Je suis étudiant en Licence Pro ATIG et je dois créer un WebSIG qui montre la répartition des hôtels dans une région de France (exemple : Normandie, code région 28, adaptable à toute région métropolitaine).

Rédige-moi un tutoriel au format .PDF (texte justifié, sauf code et cellules de tableaux), pas à pas, qui explique chaque étape, décrit le fonctionnement de tous les outils utilisés et détaille ligne par ligne tout le code fourni. Je veux un vrai didacticiel : comprendre les outils, les installer, les configurer et les mettre en place dans le projet.

CONTRAINTES
- Tout le projet doit tourner en local sur un seul ordinateur Windows 11 (pas de serveur distant). J'ai les droits administrateur.
- Outils imposés : PostgreSQL + PostGIS (base de données), pgAdmin 4 (administration et SQL), QGIS (préparation, contrôle et SYMBOLOGIE), Leaflet (carte web).
- Changement majeur par rapport à une architecture Flask + JavaScript : je ne veux PAS recopier manuellement la symbologie dans le JavaScript. La symbologie doit être définie UNE SEULE FOIS dans QGIS et apparaître automatiquement dans le navigateur. Pour cela, utiliser QGIS Server (WMS, et GetFeatureInfo pour les popups) servi par Apache HTTP Server. Après mise en place, modifier un style dans QGIS + enregistrer le projet + recharger la page doit suffire.
- Apache doit aussi servir les fichiers du site (index.html, Leaflet, etc.) afin qu'il n'y ait qu'un seul serveur web à lancer, si c'est faisable proprement. Explique si Flask reste utile ou non, et pourquoi.
- Le code JavaScript doit être écrit une fois pour toutes : affichage des couches WMS de QGIS Server, sélecteur de couches, échelle, légende récupérée via GetLegendGraphic, popups via GetFeatureInfo.

MON ENVIRONNEMENT ACTUEL (à prendre en compte)
- QGIS LTR installé avec l'installeur autonome dans C:\Program Files\QGIS 3.4x.
- OSGeo4W installé.
- PostgreSQL 19 avec pgAdmin 4 et PostGIS.
- Python 3.10 (Microsoft Store) déjà installé, si jamais il sert encore.

DONNÉES
- Hôtels : Base permanente des équipements (Insee), fichier des équipements géolocalisés en CSV, code TYPEQU = G102 (colonnes NOMRS, DEPCOM, REG, CAPACITE = nombre de chambres, LATITUDE/LONGITUDE, QUALITE_XY).
- Contours : ADMIN EXPRESS COG CARTO (IGN), GeoPackage v4 (couches region, commune ; champs code_insee, nom_officiel, population).
- Import avec ogr2ogr (OSGeo4W Shell), filtré à l'import ; stockage en Lambert-93 (EPSG:2154) ; tables propres, clés primaires, index GiST ; vue d'indicateurs par commune (nombre d'hôtels, de chambres) ; utilisateur PostgreSQL en lecture seule.

POINTS QUE LE TUTORIEL DOIT TRAITER EN DÉTAIL
1. Architecture : schéma des composants (PostgreSQL/PostGIS, QGIS Desktop, QGIS Server, Apache, navigateur/Leaflet) et trajet d'une requête WMS.
2. Installation et configuration d'Apache sous Windows (quelle distribution choisir, où la télécharger, installation en service Windows, ports), de mod_fcgid, et liaison avec qgis_mapserv.fcgi.exe : directives httpd.conf complètes et commentées, variables d'environnement nécessaires (PATH, QGIS_PREFIX_PATH, etc.), journaux d'erreurs à consulter.
3. Connexion de QGIS Server à PostGIS sans mot de passe bloquant : privilégier un fichier pg_service.conf (ou expliquer l'alternative), jamais une configuration d'authentification chiffrée que QGIS Server ne peut pas ouvrir.
4. Préparation du projet QGIS pour la publication : onglet « QGIS Server » des propriétés du projet (WMS, emprise, SCR publiés dont EPSG:3857, GetFeatureInfo, champs publiés), emplacement du .qgz, test GetCapabilities dans le navigateur.
5. Symbologie dans QGIS (choroplèthe des communes, symboles proportionnels des hôtels selon le nombre de chambres) et démonstration de la mise à jour automatique dans le navigateur.
6. Page Leaflet : index.html, style.css, app.js commentés ligne par ligne (L.tileLayer.wms, GetFeatureInfo, GetLegendGraphic).
7. Routine de lancement à chaque séance, sauvegarde de la base, tableau de dépannage (erreurs Apache 500/404, FastCGI, variables d'environnement, droits PostgreSQL, couche invalide, SCR, cache du navigateur).

EXIGENCES DE QUALITÉ
- Vérifie par recherche web les versions actuelles et les détails propres à Windows (Apache, mod_fcgid, QGIS Server via OSGeo4W) au lieu de les supposer ; signale clairement ce qui n'a pas pu être vérifié.
- Teste tout le code que tu peux tester (SQL, configuration, JavaScript) avant de l'intégrer au PDF.
- Termine par les sources et par des pistes d'amélioration.

J'ai décidé de supprimer la partie "MON ENVIRONNEMENT ACTUEL" afin que le nouveau prompt écrive un tutoriel propre, utilisable pour un utilisateur qui ne parte de rien.


On a préféré lui demander un pdf afin d'apprendre à faire les choses par nous même en suivant un tutoriel, afin de rendre toute la démarche la plus reproductible possible.

Le tutoriel créé par claude, 10 minutes plus tard est disponible ici :


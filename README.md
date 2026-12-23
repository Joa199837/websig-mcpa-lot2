# websig-mcpa-lot2

Notre premier prompt via Claude : 
> Écris moi un prompt propre en te basant sur celui-ci :
> Je suis étudiant et j'ai pour tâche de créer un WebSIG via QGIS qui montrera la répartition des hôtels dans une région de France.
> Je doit utiliser les outils pgAdmin en postgres ainsi que Leaflet et apache.
> Rédige moi un .pdf tutoriel, pas à pas, qui explique chaque étape et décrit le fonctionnement de tout les outils utilisés, si tu utilises du code détail le également.
> l'intégralité du projet devra être en local sur un seul ordinateur car je n'ai pas accès à un serveur distant à utiliser comme BDD.
> Attention, je veux un didactiel qui m'explique comment utiliser ces outils et les mettre en place dans le projet sous format .PDF
> Je ne veux pas que tu execute ce prompt, mais que tu me le réécrives afin que je te le demande dans une nouvelle discussion et partir d'une base propre.

Voici sa réponse : 
------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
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
------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
J'ai ensuite modifié son prompt pour quelque-chose qui correspondait plus à mes attentes : 

> CONTEXTE
> Je suis étudiant en Licence Pro ATIG et je dois créer un WebSIG qui montre la répartition des hôtels dans une région de France
> Rédige-moi un tutoriel au format .PDF (texte justifié, sauf code et cellules de tableaux), pas à pas, qui explique chaque étape, décrit le fonctionnement de tous les outils utilisés et détaille ligne par ligne tout le code fourni. Je veux un vrai didacticiel : comprendre les outils, les installer, les configurer et les > mettre en place dans le projet.
> CONTRAINTES
> - NE PAS CRÉER UN TUTORIEL QUI SE LIMITE AU CONTEXTE, le tutoriel doit être le plus modulable possible pour être adaptable à n'importe quel projet, ON NE SE LIMITE PAS A UN PROJET D'HOTEL DANS UNE REGION DE FRANCE, cela ne constitue qu'un exemple de projet possible. Il faut un tutoriel MODULABLE.
> - Tout le projet doit tourner en local sur un seul ordinateur Windows 11 (pas de serveur distant). J'ai les droits administrateur.
> - Outils imposés : PostgreSQL + PostGIS (base de données), pgAdmin 4 (administration et SQL), QGIS (préparation, contrôle et SYMBOLOGIE), Leaflet (carte web).
> - Changement majeur par rapport à une architecture Flask + JavaScript : je ne veux PAS recopier manuellement la symbologie dans le JavaScript. La symbologie doit être définie UNE SEULE FOIS dans QGIS et apparaître automatiquement dans le navigateur. Pour cela, utiliser QGIS Server (WMS, et GetFeatureInfo pour les popups) #servi par Apache HTTP Server. Après mise en place, modifier un style dans QGIS + enregistrer le projet + recharger la page doit suffire.
> - Apache doit aussi servir les fichiers du site (index.html, Leaflet, etc.) afin qu'il n'y ait qu'un seul serveur web à lancer, si c'est faisable proprement.
> - Le code JavaScript doit être écrit une fois pour toutes : affichage des couches WMS de QGIS Server, sélecteur de couches, échelle, légende récupérée via GetLegendGraphic, popups via GetFeatureInfo.
> POINTS QUE LE TUTORIEL DOIT TRAITER EN DÉTAIL
> 1. Architecture : schéma des composants (PostgreSQL/PostGIS, QGIS Desktop, QGIS Server, Apache, navigateur/Leaflet) et trajet d'une requête WMS.
> 2. Installation et configuration d'Apache sous Windows (quelle distribution choisir, où la télécharger, installation en service Windows, ports), de mod_fcgid, et liaison avec qgis_mapserv.fcgi.exe : directives httpd.conf complètes et commentées, variables d'environnement nécessaires (PATH, QGIS_PREFIX_PATH, etc.), journaux d'erreurs à consulter.
> 3. Connexion de QGIS Server à PostGIS sans mot de passe bloquant : privilégier un fichier pg_service.conf (ou expliquer l'alternative), jamais une configuration d'authentification chiffrée que QGIS Server ne peut pas ouvrir.
> 4. Préparation du projet QGIS pour la publication : onglet « QGIS Server » des propriétés du projet (WMS, emprise, SCR publiés dont EPSG:3857, GetFeatureInfo, champs publiés), emplacement du .qgz, test GetCapabilities dans le navigateur.
> 5. Symbologie dans QGIS et démonstration de la mise à jour automatique dans le navigateur.
> 6. Page Leaflet : index.html, style.css, app.js commentés ligne par ligne (L.tileLayer.wms, GetFeatureInfo, GetLegendGraphic).
> 7. Routine de lancement à chaque séance, sauvegarde de la base, tableau de dépannage (erreurs Apache 500/404, FastCGI, variables d'environnement, droits PostgreSQL, couche invalide, SCR, cache du navigateur).
> EXIGENCES DE QUALITÉ
> - Vérifie par recherche web les versions actuelles et les détails propres à Windows (Apache, mod_fcgid, QGIS Server via OSGeo4W) au lieu de les supposer ; signale clairement ce qui n'a pas pu être vérifié.
> - Teste tout le code que tu peux tester (SQL, configuration, JavaScript) avant de l'intégrer au PDF.
> - Termine par les sources et par des pistes d'amélioration.

On a préféré lui demander un pdf afin d'apprendre à faire les choses par nous même en suivant un tutoriel, afin de rendre toute la démarche la plus reproductible possible.

Le tutoriel créé par claude, 30min plus tard ne me convenait pas car il prenait trop le lecteur par la main, il a généré un dossier contenait tout les programmes à executer un à un pour que tout fonctionne uniquement sur la fameuse base "hotel" avec le html, css js déjà tout préparé et prémaché.
 je lui ai donc demandé de changer son tutoriel pour un tutoriel qui explique mieux comment les choses fonctionne et sans générer de dossier déjà tout fait.

> Le tutoriel ne convient pas, tu guides trop. Tu "forces" le lecteur a faire un projet autour des hôtels alors que je veux quelque chose de modulable au possible, tu dois expliquer chaque partie du code pour que un utilisateur qui n'y connait rien puisse reproduire en fonction de ce qu'il veut faire, par exemple dans la > partie 02_structure tu créés la géométrie de la façon suivante : 
> geom         geometry(Point, 2154) NOT NULL     -- Lambert-93
> Si je ne veux pas faire d'hôtel avec un point mais un réseau de ligne, je ne pense pas que cette ligne de code fonctionne car ce sera une polyligne.
> Recommence le tutoriel en expliquant COMMENT faire les choses pas en MONTRANT comment les faire.
> Ne génère pas de programme ou page déjà toute faite, il faut que l'utilisateur les fasse de lui même grâce au pdf uniquement et que ça fonctionne car l'explication est clair en fonction de ces propres besoins



Il nous a ensuité généré le pdf suivant : 

[Guide_WebSIG_local_methode.pdf](https://github.com/user-attachments/files/35938598/Guide_WebSIG_local_methode.pdf)

Il convient parfaitement pour les sections 1 à 9. Mais arrivé en section 10, cela devient trop technique étant donné que nous n'avons jamais vu de configuration Apache ou serveur.
J'ai donc demandé à l'IA de modifier encore une fois le tuto en étant plus "pas à pas" à partir de la section 10 : 

> Il me semble que à partir de la section 10, un projet ne diffère pas vraiment d'un autre suivant les couches qu'on a mise, ce sera toujours plus ou moins la même façon de configurer la suite du projet dans le tutoriel.
> Si celà est vrai, peux-tu réécrire le tutoriel de façon beaucoup plus guidée, comme tu l'as fait pour ma question précédente à partir de la section 10 ? Car celà devient trop technique 

Et voici donc le tutoriel pdf nouvellement généré : 
[Guide_WebSIG_local_methode-1.pdf](https://github.com/user-attachments/files/35938748/Guide_WebSIG_local_methode-1.pdf)

20 Décembre 2026 

Décision d'organisation du travail en distanciel. 
Création du branche personnelle nous permettant de travailler et d'apprendre sur le WebSIG chacun de notre côté et de partager rapidement les solutions qui sont trouvés. 

23 Décembre 2026 

Ajout de bootstrap, permet de répondre à la demande d'utilisation sur téléphone ou tablette. 
A récupérer dans la branche Audrey. 
Dézipper, à ajouter dans site > lib > _dézipper ici_
 Dans le HTML ajout : 
  *<link rel="stylesheet" href="lib/bootstrap/css/bootstrap.min.css">*
      à mettre avant les link leaftlet et syle.css

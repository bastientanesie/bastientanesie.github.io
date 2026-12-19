---
title: "Une application de gestion de projet qui a survécu à deux de ses propres architectures"
description: "Une SPA de gestion de tâches conçue pour des conseillers d’entreprise, avec mode hors ligne et synchronisation en temps réel, refondue deux fois pour rester pertinente en sept ans de production."
slug: application-gestion-projet-temps-reel
role: Lead Developer
logo:
  alt: Logo de la marque PERI-G
---

## Contexte

PERI-G est un cabinet de conseil qui aide les entreprises à mener leurs transformations :
climat, énergie, numérique. Ses conseillers passent beaucoup de temps sur site, chez leurs
clients, parfois dans des zones rurales où la connexion est peu fiable. ALIX a été conçue pour
accompagner ce travail : une application de gestion de projets et de tâches, quelque part entre
Trello et une bibliothèque structurée de plans d’action, pensée spécifiquement pour les
conseillers d’entreprise et les sociétés qu’ils accompagnent. Sa valeur va au-delà du suivi de
tâches : c’est la combinaison d’un catalogue de modèles soigneusement sélectionnés couvrant les
plans de transformation les plus courants, d’une collaboration en temps réel entre les
conseillers et leurs clients, et d’un mode hors ligne grâce auquel tout continue de fonctionner
quand le réseau fait défaut. Wixiweb prend en charge l’intégralité du périmètre depuis le
début : conception, développement, support continu.

## Stack technique

La stack d’origine reflétait les ambitions du produit : Zend Framework 3 avec une architecture
hexagonale côté backend, MySQL pour l’authentification et les espaces de travail, CouchDB pour
les données applicatives, choisi précisément pour son protocole de réplication intégré, qui
rendait possibles à la fois la synchronisation en temps réel et le mode hors ligne. Le frontend
était une SPA Ember.js, encapsulée dans Electron pour une utilisation sur le terrain depuis un
ordinateur.

Après deux ans en production, une crise de performance a entraîné la première refonte majeure.
CouchDB, interrogé directement par les clients web et desktop, ne tenait pas la charge. La
correction a été structurelle : abandonner Electron, remplacer la majeure partie de la couche
CouchDB par MySQL et introduire une API Node.js/Express entre le frontend et la base de
données, des événements WebSocket prenant le relais pour le temps réel.

La seconde refonte est en cours. La SPA Ember.js est bloquée sur une version dépréciée depuis
2021, sans chemin de mise à jour viable. La stack de remplacement se compose de Laravel 12,
Blade, Tailwind CSS, Vue.js pour les composants réactifs et Laravel Reverb pour les WebSockets :
un ensemble que toute l’équipe maîtrise, et que PERI-G pourrait reprendre en interne si le
besoin s’en faisait sentir.

La réécriture s’est accompagnée de sa propre chaîne de livraison. GitLab CI et Deployer PHP,
tous deux exécutés dans Docker, construisent, testent et déploient l’application via SSH sur un
serveur Ubuntu géré avec Proxmox. Des tests de bout en bout avec Playwright et Renovate pour la
mise à jour des dépendances sont en cours de déploiement par-dessus.

## Mon rôle

### V1 : Ember, CouchDB et la refonte Node.js

J’ai rejoint le projet comme lead developer en 2018, responsable de l’architecture frontend dès
le départ. Cela impliquait de mener la R&D qui a façonné la stack initiale : évaluer React, Vue
et Ember pour trouver la solution adaptée à une équipe habituée aux frameworks complets plutôt
qu’aux assemblages de bibliothèques. Ember l’a emporté : ses conventions, sa couche de données
intégrée et sa structure MVC correspondaient à la façon de travailler de l’équipe. J’ai aussi
porté le choix de CouchDB, au vu des preuves faites par son protocole de réplication pour la
synchronisation hors ligne. Côté backend, j’ai contribué au choix de l’architecture hexagonale,
que notre expérience sur OMICtools rendait naturel, ainsi qu’à la couche d’authentification
OAuth2.

Quand les plaintes sur les performances se sont multipliées au bout de deux ans, j’ai mené
l’investigation aux côtés du chef de projet. Trouver le goulot d’étranglement dans un système à
plusieurs composants, mêlant CouchDB, Ember et Electron, a demandé un travail méthodique. Une
fois le diagnostic posé, l’ampleur de la correction est devenue claire : 154 endpoints d’API à
développer et à migrer vers Node.js et MySQL, sur plusieurs mois, à deux développeurs. J’ai pris
en charge la partie MySQL et piloté l’ensemble du chantier. Résultat : les lenteurs signalées ont
été complètement éliminées, avec une architecture allégée, moins de composants et aucun nouveau
bug introduit.

### V2 : Laravel, Vue.js et une chaîne de livraison

En 2026, je pilote la seconde réécriture majeure : une migration complète d’Ember vers Laravel
et Vue.js, structurée en lots incrémentaux plutôt qu’en un unique gel d’un an. Migrer
fonctionnalité par fonctionnalité (la page de paramètres du projet, puis la liste des tâches,
puis la vue d’une tâche, et ainsi de suite) est une approche que j’ai contribué à concevoir pour
rendre l’investissement supportable pour le client : étaler le coût, maintenir la version
existante entre les lots, continuer à livrer. Les premiers lots sont en cours.

Livrer lot après lot ne fonctionne que si chaque mise en production est peu coûteuse et sûre :
j’ai donc aussi mis en place l’outillage autour du code. Un pipeline GitLab CI, exécuté dans
Docker, construit l’application et lance la suite de tests. Deployer PHP la déploie ensuite via
SSH sur un serveur Ubuntu géré avec Proxmox. Le workflow de déploiement gère les migrations de
base de données, le retour à la version précédente en cas de problème et une page de maintenance
affichée pendant la bascule.

La programmation agentique a également rendu abordable un filet de sécurité plus large : nous
avons commencé à ajouter des tests de bout en bout Playwright couvrant les parcours utilisateurs
critiques, et nous travaillons sur Renovate pour automatiser la mise à jour des dépendances PHP
et NPM, une réponse directe à la version dépréciée d’Ember à l’origine de tout cela.

### Tout au long du projet

Sur les deux versions, j’ai assuré la direction technique du projet, encadré un autre
développeur pendant la refonte MySQL et suivi PERI-G de près pendant sept ans d’évolutions du
périmètre, de contraintes budgétaires et de décisions d’architecture.

## Rétrospective

ALIX est le projet qui m’a le plus demandé sur le plan technique. Deux virages majeurs, chacun
avec de vrais enjeux : l’un pour sortir d’une crise de performance qui érodait la confiance des
utilisateurs, l’autre pour éviter qu’un frontend en déclin ne devienne une impasse. Les deux ont
exigé la même chose : un diagnostic avant toute prescription, et assez de confiance dans ce
diagnostic pour s’engager dans un changement de cap important.

Ce dont je suis le plus satisfait, c’est la continuité. L’application tourne toujours et continue
de grandir : plus de 2 000 utilisateurs dans plus de 70 espaces de travail, près de
8 000 projets, plus de 180 000 tâches suivies. Après sept ans et deux changements d’architecture,
cela ne doit rien au hasard. La réécriture en cours n’est pas une réaction de panique : c’est
l’aboutissement prévu d’une stratégie qui a permis d’avancer sans jamais raser le produit pour
repartir de zéro. La chaîne de livraison, les tests de bout en bout et la mise à jour automatisée
des dépendances doivent l’empêcher de redevenir un projet legacy. Au fond, c’est pour cela que le
client a fait appel à nous, et c’est ce qui nous a valu la confiance de nos clients au fil des
années.

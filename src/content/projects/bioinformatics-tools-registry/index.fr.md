---
title: "Construire un registre de bio-informatique capable de survivre à son propre succès"
description: "Développé de zéro pour une startup de bio-informatique, ce registre sur mesure a atteint 100 000 outils et rivalisé avec des plateformes soutenues par des universités."
slug: registre-outils-bio-informatique
role: Lead Developer
logo:
  alt: Logo de la marque OMICtools
---

## Contexte

OMICtools était une startup de bio-informatique qui construisait le premier registre
centralisé des outils et des workflows utilisés par les laboratoires de recherche du monde
entier, pour l’analyse de données génomiques, transcriptomiques, protéomiques et
métabolomiques. Les utilisateurs étaient surtout des chercheurs titulaires d’un doctorat et
des ingénieurs en bio-informatique : un public spécialisé, aux attentes exigeantes. Le client
a fondé l’entreprise avec Wixiweb comme principal partenaire technique dès le premier jour et
une feuille de route en trois phases : remplacer un CMS du marché par un registre développé
sur mesure, collecter et organiser des workflows réels issus de laboratoires du monde entier,
puis proposer une couche PaaS permettant d’exécuter ces workflows directement dans le
navigateur. Le projet n’a jamais atteint la troisième phase, mais les deux premières ont été
entièrement réalisées, et à grande échelle.

## Stack technique

La stack reposait sur Zend Framework 2 et MySQL, avec Bootstrap 3, LessCSS, jQuery et Gulp. La
décision d’architecture déterminante, prise collectivement sur proposition du lead developer,
a été d’adopter l’architecture hexagonale dès le départ : classes de domaine, CQRS, bus
d’événements, séparation nette entre logique métier et infrastructure. Cet investissement
initial dans la structure a porté ses fruits tout au long du projet : le registre a atteint
près de 100 000 outils sans une seule refonte majeure du code.

Au-delà de ce socle, l’application intégrait un nombre important d’API tierces : OAuth GitHub
et Google, synchronisation avec des moteurs de recherche spécialisés en bio-informatique,
soumission des sitemaps via Google Search Console et récupération des DOI via l’API MDS de
DataCite. Le multilingue était géré avec gettext et POEdit. Un travail SEO sérieux (schémas
JSON-LD, balisage microdata, stratégies de cache agressives) complétait l’ensemble.

## Mon rôle

J’ai travaillé sur ce projet en binôme avec le chef de projet, qui était aussi le lead
developer. Les réunions avec le client avaient lieu au moins une fois par semaine mais, à ce
stade de ma carrière, je n’y participais pas. En revanche, j’étais régulièrement associé aux
spécifications techniques : le lead developer me sollicitait souvent pour réfléchir aux
fonctionnalités et les cadrer avant leur arrivée sur le tableau Trello. Nous travaillions en
sprints agiles d’une semaine.

Concrètement, je suis intervenu sur la majeure partie de la plateforme. J’ai contribué à
l’éditeur de contenu, proche d’un CMS, que l’équipe d’OMICtools utilisait pour documenter
chaque outil du registre, ainsi qu’au système de modération des contributions de la
communauté : une partie importante du produit, puisque la valeur du registre dépendait
entièrement de la qualité et du volume de son contenu. J’ai travaillé sur les intégrations
d’API tierces : parcours OAuth pour GitHub et Google, synchronisation avec les moteurs de
recherche, soumission des sitemaps, récupération des DOI via DataCite. J’ai aussi participé à
la mise en place du multilingue tout au long du projet.

Le SEO représentait une part significative du projet : balisage de données structurées en
JSON-LD et microdata, cache conçu pour absorber les besoins d’indexation d’un registre de
100 000 outils, le tout pour rivaliser en visibilité avec des outils créés par des
laboratoires soutenus par des universités et dotés de ressources bien supérieures. La
concurrence était réelle (de grandes institutions européennes et américaines avaient leurs
propres plateformes) et, pour s’imposer, il fallait de la crédibilité technique, pas seulement
du volume de contenu.

En deux ans, le client est passé d’un fondateur seul à une équipe d’une vingtaine de
personnes, pour la plupart des chercheurs titulaires d’un doctorat en bio-informatique. La
plateforme a tenu bon du début à la fin.

## Rétrospective

OMICtools n’a pas concrétisé toute son ambition. La phase PaaS n’a jamais vu le jour : les
contraintes budgétaires, liées aux levées de fonds en cours, ont maintenu les priorités sur le
produit en production. L’entreprise a fini par conclure un accord confidentiel avec un
concurrent et a cessé son activité.

Ce qui a été construit était pourtant bien réel : une plateforme bien architecturée, qui a
grandi proprement, servi des milliers de chercheurs et tenu son rang dans un domaine dominé
par des outils soutenus par de grandes institutions. L’architecture hexagonale, qui semblait
ambitieuse à l’époque pour une équipe de deux personnes, a prouvé sa valeur en deux ans de
développement continu : le code a grandi sans casser.

Pour moi, ce projet a été formateur. C’était ma première véritable confrontation à la
réflexion architecturale à cette échelle : CQRS, modélisation du domaine, patterns
événementiels. Travailler aux côtés d’un lead developer qui poussait l’équipe à bien
construire les choses m’a marqué. Ces fondations ne m’ont pas quitté.

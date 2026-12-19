---
title: "Dix ans, zéro réécriture : faire évoluer une plateforme d’apprentissage des langues en ligne"
description: "Dix ans à maintenir et à faire évoluer une plateforme legacy, pour que le client n’ait jamais à repartir de zéro."
slug: plateforme-apprentissage-langues
role: Lead Developer
logo:
  alt: Logo de la marque 7Speaking
---

## Contexte

1to1Progress, ce sont dix ans de confiance. Cette plateforme d’apprentissage des langues (cours particuliers en ligne, outils de visioconférence, espaces dédiés aux apprenants, aux formateurs, aux responsables de formation et aux administrateurs) a été entièrement développée et maintenue par Wixiweb. Le client a fait le choix délibéré de ne jamais constituer d’équipe technique en interne et de nous confier l’entière responsabilité de sa stack. C’est une relation rare, qui implique autant de responsabilité que de liberté.

En 2021, 1to1Progress a fusionné avec 7Speaking, ouvrant un nouveau chapitre pour le projet, et pour mon rôle en son sein.

## Stack technique

La stack raconte dix ans d’évolution progressive d’un projet legacy : Zend Framework 1 et PHP 5 au départ, avec jQuery, du CSS sur mesure et un dépôt SVN. Plutôt que de pousser à une réécriture complète, coûteuse, risquée et difficile à justifier d’un point de vue commercial, nous avons choisi une modernisation par étapes : introduction de Composer, migration de SVN vers Git, adoption de Gulp, puis de Sass. À partir de 2022, les nouveaux composants de l’application ont été développés avec Webpack, Vue.js et Tailwind CSS. La plateforme tourne actuellement sur PHP 7.4 : la migration vers PHP 8 n’a jamais obtenu le feu vert du client, pris entre les contraintes budgétaires et les priorités absorbées par la fusion avec 7Speaking. C’est moins prestigieux qu’une réécriture complète, mais le client a pu continuer d’avancer sans interruption de service ni explosion du budget.

## Mon rôle

### Les débuts

C’est le premier projet sur lequel j’ai travaillé en rejoignant Wixiweb, comme simple développeur dans une équipe de quatre. Mon manager gérait le projet, je réalisais mes tâches en autonomie. Un début classique.

### La montée en responsabilité

À partir de 2016, j’ai naturellement endossé le rôle de lead developer. Wixiweb avait grandi (cinq ou six personnes à ce moment-là) et mon manager, entre l’accompagnement commercial et la gestion d’autres clients, avait de moins en moins de temps à consacrer à ce projet. J’ai commencé à participer aux réunions avec le client, à me rapprocher de la roadmap produit et à traiter directement les demandes de support. Dès 2019, la gestion de projet au quotidien me revenait entièrement : rédaction des spécifications techniques, priorisation des demandes, organisation des tâches.

### La fusion avec 7Speaking

En 2021, la fusion avec 7Speaking a changé la donne. L’objectif commun était de réunir les fonctionnalités des deux plateformes dans une SPA React développée par l’équipe de 7Speaking. Pour y parvenir, nous avons construit une API complète dédiée et une couche d’authentification OAuth2, un projet que j’ai porté de bout en bout : spécification, cadrage, développement.

J’ai intégré l’organigramme de 7Speaking comme représentant technique de 1to1Progress, avec une réunion de planification chaque semaine et deux standups hebdomadaires, le tout en anglais. Loin d’être une difficulté, c’était une opportunité : je lis et j’écoute de l’anglais tous les jours, mais il me manquait une chose, le parler, avec ce fichu accent français. Le pratiquer dans un cadre professionnel exigeant était exactement ce qu’il me fallait pour combler enfin cette lacune.

### Encadrer et faire progresser un développeur junior

À peu près à la même période, Wixiweb a recruté un développeur junior, dont je suis devenu responsable sur ce projet.

J’ai assuré son intégration et je l’ai formé sur une base de code chargée de dix ans d’histoire. Je gérais aussi son planning et sa charge de travail. Pendant les quatre à cinq premiers mois, j’ai travaillé en étroite collaboration avec lui, en pair programming et en revue de code, jusqu’à ce qu’il puisse travailler seul. Dès lors, je lui ai fait entièrement confiance.

Il a travaillé avec moi sur le projet pendant deux ans, puis a pris des responsabilités sur d’autres projets, cette fois en totale autonomie. Le voir en arriver là est l’une de mes plus grandes fiertés sur ce projet.

## Rétrospective

Ce projet m’a accompagné pendant presque toute ma carrière chez Wixiweb, et je le considère comme une véritable réussite personnelle, pas seulement technique. Ce qui compte, c’est que tout ce que nous avons construit a été réellement utile : aux apprenants qui réservaient leurs cours, aux formateurs qui géraient leurs plannings, aux équipes de 1to1Progress dont les processus internes se sont vraiment améliorés. Avoir accès à ce genre de retours (un apprenant qui trouve enfin l’outil simple, un responsable de formation qui gagne du temps), c’est ce qui donne du sens à ce métier pour moi. Tout comme voir un développeur junior que j’ai intégré devenir pleinement autonome et gagner ses propres responsabilités sur d’autres projets.

En 2026, 7Speaking a achevé la migration de toutes les fonctionnalités vers sa propre application. Le projet 1to1Progress a été arrêté : une conclusion logique après la fusion, presque inévitable. Mais pas une fin triste. Dix ans de travail utile, c’est un beau parcours.

J’ai grandi avec ce projet. Et je suis fier de ce que nous avons fait.

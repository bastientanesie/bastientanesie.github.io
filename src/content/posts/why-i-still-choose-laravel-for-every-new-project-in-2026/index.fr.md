---
title: "Pourquoi je choisis toujours Laravel pour chaque nouveau projet en 2026"
description: "Après 15 ans passés entre CodeIgniter, Zend Framework et Laravel, voici pourquoi Laravel continue de s’imposer pour mes nouveaux projets en 2026, au-delà de l’habitude."
slug: pourquoi-je-choisis-toujours-laravel-en-2026
---

J’ai livré du code en production avec CodeIgniter, puis Zend Framework 1, 2 et 3, avant d’arriver à Laravel. « L’avant-Laravel », je l’ai connu de l’intérieur, ce n’est pas une caricature. Laravel continue de s’imposer pour chaque nouveau projet, et voici pourquoi.

## Laravel fait du chemin sûr le chemin facile

Les meilleurs frameworks ne se contentent pas de rendre possibles les choses difficiles. Ils font de la bonne pratique la solution de facilité, et Laravel est particulièrement doué pour cela. Le chemin par défaut, celui que l’on suit sans trop réfléchir, est généralement le chemin sécurisé et maintenable. Il faut vraiment y mettre du sien pour en sortir.

Prenez l’authentification. Dans un projet en PHP pur, vous allez chercher « PHP session login » sur Google, copier un bout de code bancal depuis Stack Overflow et passer une semaine à l’auditer. Avec Zend Framework, vous écriviez vous-même vos adaptateurs d’authentification et vos ACL, soit des jours de lecture avant d’écrire la moindre ligne utile. Avec Laravel, je me tourne vers [Fortify](https://laravel.com/docs/13.x/fortify) comme backend headless pour l’authentification :

```bash
composer require laravel/fortify
php artisan vendor:publish --provider="Laravel\Fortify\FortifyServiceProvider"
php artisan migrate
```

Fortify vous apporte une connexion avec limitation du nombre de tentatives, la réinitialisation du mot de passe, la vérification de l’adresse e-mail et l’authentification à deux facteurs, le tout implémenté et testé, sans rien imposer côté frontend. Pour une preuve de concept rapide, quand je ne veux pas brancher les vues à la main, j’utilise plutôt l’un des [starter kits](https://laravel.com/docs/13.x/starter-kits) officiels, qui associent Fortify à une interface fonctionnelle. Dans les deux cas, le comportement par défaut est correct, et mal faire demande plus d’efforts que bien faire.

## Expressif, sans magie

La réputation « magique » de Laravel m’a toujours agacé, non parce qu’elle est fausse, mais parce qu’elle passe à côté du sujet. Oui, il y a des façades. Oui, vous pouvez écrire `Cache::get('key')` sans rien injecter. Mais c’est une magie _facultative_, posée par-dessus un conteneur IoC parfaitement ordinaire, que vous pouvez utiliser comme n’importe quel autre.

Voici une requête Eloquent tirée d’un cas réel, qui liste les articles publiés filtrés par tag :

```php
$articles = Article::query()
    ->with(['author', 'tags'])
    ->whereHas('tags', fn ($q) => $q->where('slug', $tag))
    ->published()   // scope local
    ->latest()
    ->paginate(15);
```

Ce code est lisible pour un développeur qui n’a jamais touché à PHP. Il exprime une _intention_, pas une implémentation. Comparez avec l’équivalent en DQL de Doctrine, et dites-moi laquelle des deux bases de code vous préféreriez maintenir dans cinq ans.

> « Un framework doit rendre votre intention lisible pour le prochain développeur, y compris pour vous-même, plus tard, à 19 h, en train de corriger un bug en production. »

## L’écosystème, évalué honnêtement

Soyons honnêtes au sujet de l’écosystème, car c’est à la fois une force et un risque.

- **[Horizon](https://laravel.com/docs/12.x/horizon)** : une supervision des files d’attente qui fonctionne vraiment, et qui est agréable à regarder. Mes volumes sont modestes (quelques centaines de jobs par jour, pas des dizaines de milliers), mais le tableau de bord et la possibilité de voir d’un coup d’œil les jobs en échec m’ont fait gagner un vrai temps de débogage, quelle que soit l’échelle.
- **[Telescope](https://laravel.com/docs/12.x/telescope)** : un outil de débogage en développement local qui fait gagner des heures chaque semaine. Requêtes HTTP, requêtes SQL, logs, e-mails, tout au même endroit.
- **[Passport](https://laravel.com/docs/12.x/passport)** : une implémentation complète de serveur OAuth2. Je l’ai utilisé pour exposer une API à des intégrations tierces, et il a éliminé toute une catégorie de décisions du type « comment gère-t-on l’authentification des clients externes ».
- **[Reverb](https://laravel.com/docs/12.x/reverb)** : le serveur WebSocket de Laravel. L’ajouter à un projet qui avait besoin de notifications en temps réel a pris un après-midi, pas un sprint.

Le risque à nommer : une part importante de l’orientation de cet écosystème dépend des priorités de Taylor Otwell et de son équipe. C’est une vraie dépendance, et la gouvernance plus distribuée de Symfony est plus résiliente sur le papier. Ce qui tempère ce risque en pratique, c’est que l’écosystème _communautaire_ autour de Laravel (packages, tutoriels, réponses sur Stack Overflow, conférences) est exceptionnellement mature et dense. Même si les outils officiels cessaient d’évoluer demain, il resterait plus de ressources maintenues par la communauté sur lesquelles s’appuyer qu’avec la plupart des frameworks que j’ai utilisés.

### Sur l’objection « trop magique »

Je l’entends surtout de la part de développeurs venant de frameworks plus explicites, où la configuration tient une grande place. Ma réponse : passez une semaine à lire le code source du conteneur, de l’ORM Eloquent et du moteur de routage. Il n’y a aucune magie là-dedans. Il y a un usage astucieux et standard de l’API de réflexion de PHP, des closures et des traits. Le tout parfaitement lisible.

L’architecture d’une application Laravel est aussi propre que vous la faites. Utilisez des Actions, des DTO, des services, appliquez le Domain-Driven Design si votre domaine le justifie. Laravel ne vous empêche de faire rien de tout cela : il ne vous l’impose simplement pas dès le premier jour, ce qui est le bon choix par défaut pour la plupart des projets.

## Comment je structure un nouveau projet

Après des années d’itérations, voici l’arborescence avec laquelle je démarre chaque projet :

```text
app/
  Actions/          # Classes à responsabilité unique, 1 méthode chacune
  Http/
    Controllers/    # Légers, limités au routage
    Requests/       # Validation des requêtes de formulaire
  Jobs/              # Appellent les Actions en arrière-plan
  Models/            # Légers, sans logique métier
  Policies/          # Contrôle d'accès, appliqué scrupuleusement
  Services/         # Services du domaine, injectés
```

Pour les projets plus importants, j’ajoute un répertoire `domain/` composé de classes PHP pures : pas d’Eloquent, pas de façades, aucune dépendance à Laravel. C’est là que vit la logique métier, testable avec PHPUnit seul, sans passer par le test case de Laravel.

## Le pari de Laravel sur l’IA agentique, un point de plus en sa faveur

Les outils d’IA officiels de Laravel ne sont pas une expérience menée en marge : ce sont trois packages distincts qui résolvent trois problèmes distincts, et [Laravel les présente lui-même ainsi](https://laravel.com/blog/announcing-laravel-boost) : l’[AI SDK](https://laravel.com/blog/introducing-the-laravel-ai-sdk) vous aide à _construire_ des fonctionnalités d’IA dans votre application, Boost aide les agents de code à _écrire_ de meilleur code Laravel, et Laravel MCP aide les outils d’IA _externes_ à interagir avec votre application.

[Laravel Boost](https://laravel.com/blog/announcing-laravel-boost) est un serveur MCP qui connaît Laravel et que l’on installe comme dépendance de développement. Il donne aux agents de code comme Claude Code des outils pour exécuter Tinker, interroger votre base de données, inspecter votre schéma et récupérer la documentation propre à votre version. Le code généré suit ainsi les conventions réelles de votre projet, et non l’idée que les données d’entraînement du modèle se faisaient de Laravel.

L’[AI SDK](https://laravel.com/blog/introducing-the-laravel-ai-sdk) répond à un tout autre besoin : une API unifiée pour intégrer des _fonctionnalités_ d’IA à votre application, avec OpenAI, Anthropic, Gemini et d’autres derrière une seule interface, et où les agents, les outils et les sorties structurées sont des éléments de premier plan.

Rien de tout cela ne suffit à faire gagner Laravel. Mais à l’approche de 2027, alors que tous les frameworks se précipitent pour greffer après coup des outils d’IA, pouvoir compter sur des packages officiels et cohérents, plutôt que sur une pile de wrappers communautaires, est une raison de plus pour qu’il reste mon choix par défaut.

## Conclusion

Laravel n’est pas parfait. Sa documentation est parfois en retard sur les fonctionnalités. Le pattern des façades peut rendre l’assistance de l’IDE frustrante sans [Larastan](https://github.com/larastan/larastan) ou [Laravel Idea](https://laravel-idea.com/). Et si vous construisez quelque chose qui exige réellement des performances extrêmes sous de fortes contraintes, un framework plus rigide vous conviendra peut-être mieux. Je serais d’ailleurs sincèrement curieux d’échanger avec quelqu’un dans cette situation.

Mais pour la grande majorité des applications web (produits SaaS, API, plateformes de contenu, outils internes), Laravel reste le framework le plus productif, le plus maintenable et le plus _réjouissant_ que j’aie utilisé en 15 ans et quatre frameworks. Et le plaisir, d’après mon expérience, produit de meilleurs logiciels.

C’est pour cela que je le choisis encore en 2026. Et probablement en 2027 aussi.

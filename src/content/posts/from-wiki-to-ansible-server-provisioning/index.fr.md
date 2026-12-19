---
title: "Provisionner ses serveurs avec Ansible : pourquoi j’ai remplacé la procédure de notre wiki"
description: "Assez de copier-coller des procédures d’installation en croisant les doigts ? Voici comment j’ai remplacé notre wiki interne par Ansible, et pourquoi vous devriez en faire autant."
slug: du-wiki-a-ansible-provisionner-ses-serveurs
---

Provisionner un serveur à partir d’une procédure de wiki, c’est un mensonge que
l’on se raconte. Ça ressemble à un processus. Ça donne l’impression d’un
processus. Et puis quelqu’un copie-colle la mauvaise ligne un vendredi à 16 h 45,
et vous perdez trois heures à comprendre pourquoi la connexion SSH ne fonctionne
pas.

## L’illusion du wiki

Chez [Wixiweb](https://www.wixiweb.fr/), nous gérons nos propres serveurs dédiés
OVH. Chaque client dispose de sa propre machine virtuelle via
[Proxmox](https://www.proxmox.com/), et nous documentons tout dans un wiki
[Outline](https://www.getoutline.com/) auto-hébergé. Des procédures pas à pas,
proprement rédigées, (plus ou moins) tenues à jour. Sur le papier, ça paraît
solide.

En pratique, c’est la recette idéale pour des erreurs discrètes, invisibles.

Le problème d’une procédure, c’est qu’elle exige de la personne qui la suit
d’être concentrée à 100 %, 100 % du temps. Une étape sautée, un copier-coller
raté, une valeur de configuration mal lue, et rien ne vous le signale. Pas
d’erreur, pas d’avertissement, pas de retour. Le serveur démarre, tout semble
normal, et vous passez à autre chose. L’erreur, elle, reste là, dormante, en
attendant le pire moment pour se manifester. Parfois, c’est vous qui la
découvrez, par hasard. Le plus souvent, c’est le client. Et rien ne ruine votre
crédibilité plus vite qu’un client qui signale un problème tapi depuis trois mois
dans un `sshd_config` mal configuré.

## La « solution » du script bash

L’étape suivante, assez naturelle, a été d’automatiser les parties répétitives
avec un script bash. Bonne intention, idée raisonnable, mauvais résultat.

Le script fonctionnait, certes, mais il est arrivé avec son propre lot de
problèmes, qui se sont aggravés avec le temps :

- Il utilise une syntaxe bash avancée que peut-être deux personnes de l’équipe
  lisaient vraiment avec aisance
- Il est bien moins explicite que la procédure du wiki qu’il est censé remplacer
- Il s’est peu à peu transformé en boîte noire : tout le monde le lançait,
  personne ne le comprenait entièrement, et quand quelque chose cassait, personne
  ne voulait y toucher

C’est ce dernier point qui fait le plus de dégâts. Pour être juste, le script est
en réalité bien maintenu : il tourne de manière fiable depuis des années, et
chaque fois qu’il a fallu corriger quelque chose, cela a été fait rapidement. Le
problème n’est pas le script lui-même. C’est ce qu’il fait à l’équipe.

Quand quelque chose marche tout seul, on cesse de chercher à le comprendre.
Personne ne creuse ce que fait réellement le script, personne ne se familiarise
avec le processus d’installation dans son ensemble, et la maîtrise de bash stagne
doucement. La procédure existe dans le wiki, l’automatisation existe dans le
script, et la représentation mentale de ce qui les relie existe dans la tête de
peut-être deux personnes. Tous les autres lancent le script et passent à la
suite. C’est une façon fragile de conserver un savoir. Non pas parce que le script
va casser (il ne cassera probablement pas), mais parce que le jour où vous devez
l’adapter, déboguer un cas limite ou accueillir une nouvelle personne, vous
réalisez que la compréhension n’a jamais dépassé ceux qui l’ont écrit.

## Pourquoi Ansible, précisément

Je connaissais vaguement [Ansible](https://www.ansible.com/) depuis des années,
sans jamais avoir eu de raison concrète de l’apprendre. Cette fois, j’en tenais
une.

Pour les non-initiés : Ansible est un outil d’automatisation open source qui
permet de décrire l’état d’une infrastructure en YAML. Vous définissez _ce que_
vous voulez (des paquets installés, des fichiers déployés, des services démarrés)
et Ansible détermine _comment_ y parvenir. Aucun agent à installer sur les
machines cibles, juste un accès SSH et Python. Ce dernier point compte : aucune
infrastructure à maintenir pour simplement faire tourner votre automatisation.

Plusieurs choses m’ont fait préférer Ansible aux autres solutions :

**Le YAML est lisible par des non-spécialistes.** Dans notre contexte, c’était le
critère décisif. Un administrateur système, un développeur, même un chef de projet
curieux peut lire une tâche Ansible et comprendre ce qu’elle fait. À lui seul, ce
point résout le problème de la boîte noire.

**L’idempotence est native.** Lancez deux fois le même playbook, vous obtenez le
même résultat. Les
[modules](https://docs.ansible.com/ansible/latest/collections/index_module.html)
Ansible vérifient l’état actuel avant d’agir : si un paquet est déjà installé,
Ansible passe. Si une ligne de configuration correspond déjà, il n’y touche pas.
C’est le comportement que vous _pensez_ obtenir de votre script bash, mais qu’il
n’a probablement pas.

**C’est structuré par conception.** Ansible repose sur la notion de
[rôles](https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_reuse_roles.html) :
des unités autonomes qui gèrent un seul sujet (configuration SSH, installation de
PHP, vhosts Apache). Chaque rôle a une arborescence prévisible, ses propres
tâches, variables et templates. Cela vous oblige à organiser votre automatisation
comme bash ne le fera jamais.

## Des étapes de la procédure aux rôles Ansible

J’ai pris notre procédure interne de provisionnement (sept étapes, expurgées pour
des raisons évidentes) et j’ai associé chacune à un rôle Ansible :

| Étape de la procédure                          | Rôle Ansible |
| ---------------------------------------------- | ------------ |
| Dépendances système et mise à jour des paquets | `common`     |
| Utilisateurs système                           | `users`      |
| Installation et configuration de SSH           | `ssh`        |
| Installation et configuration de PHP           | `php`        |
| Installation et configuration de MySQL         | `mysql`      |
| Installation et configuration d’Apache         | `apache`     |
| Création des vhosts Apache                     | `vhosts`     |

Le playbook principal se contente de les appeler à la suite :

```yaml
# playbook.yml
- name: Provision web server
  hosts: new_server
  become: true
  roles:
    - common
    - users
    - ssh
    - php
    - mysql
    - apache
    - vhosts
```

L’inventaire pointe vers la VM cible :

```ini
# inventory/hosts.ini
[new_server]
192.168.1.50 ansible_user=root
```

C’est tout. `ansible-playbook -i inventory/hosts.ini playbook.yml`, et vous allez
vous faire un café (ou un chocolat chaud, dans mon cas).

### Un rôle concret : SSH

Le rôle SSH illustre bien ce qui rend Ansible agréable à utiliser. Voici une
version simplifiée de ce qu’il fait :

```yaml
# roles/ssh/tasks/main.yml

- name: Disable root login
  ansible.builtin.lineinfile:
    path: /etc/ssh/sshd_config
    regexp: "^#?PermitRootLogin"
    line: "PermitRootLogin no"
    state: present

- name: Disable password authentication
  ansible.builtin.lineinfile:
    path: /etc/ssh/sshd_config
    regexp: "^#?PasswordAuthentication"
    line: "PasswordAuthentication no"
    state: present

- name: Deploy authorized keys for system users
  ansible.posix.authorized_key:
    user: "{{ item.name }}"
    key: "{{ item.ssh_public_key }}"
    state: present
  loop: "{{ system_users }}"

- name: Restart SSH
  ansible.builtin.service:
    name: sshd
    state: restarted
```

La variable `system_users` vient du `vars/main.yml` du rôle ou des variables de
groupe du playbook : une liste d’utilisateurs définie une seule fois et réutilisée
par tous les rôles qui en ont besoin.

Comparez avec l’incantation bash équivalente à base de `sed`, et dites-moi
laquelle vous préféreriez confier à un développeur junior pour relecture. Ou à
vous-même dans six mois (déjà vécu, déjà fait, je ne recommencerai pas).

L’idempotence mérite qu’on s’y attarde ici : lancez ce rôle sur un serveur où la
connexion root est déjà désactivée, et il ne se passe rien. Lancez un script bash
qui fait la même chose sans précaution, et vous risquez de vous retrouver avec des
lignes en double dans `sshd_config`. Ansible vérifie avant d’agir.

### Variables et secrets : pas une question secondaire

Une question mérite d’être abordée de front : si les clés publiques SSH et les
mots de passe vivent dans des variables, où vont réellement ces variables ? Et
comment éviter de commiter un mot de passe root dans votre dépôt Git ?

Ansible propose un système de variables à plusieurs niveaux. Les valeurs non
sensibles se trouvent dans de simples fichiers YAML : `group_vars/all.yml` pour ce
qui est partagé entre tous les hôtes, le `vars/main.yml` de chaque rôle pour les
valeurs par défaut propres à ce rôle. Pour la liste `system_users` utilisée dans le
rôle SSH, cela pourrait donner :

```yaml
# group_vars/all.yml
system_users:
  - name: deploy
    ssh_public_key: "ssh-ed25519 AAAAC3Nz... deploy@wixiweb.fr"
  - name: bastien
    ssh_public_key: "ssh-ed25519 AAAAC3Nz... bastien@wixiweb.fr"
```

Les clés publiques ? En clair, aucun problème, c’est littéralement leur raison
d’être. Les mots de passe, les tokens privés, les identifiants de base de données ?
C’est là qu’intervient
[Ansible Vault](https://docs.ansible.com/ansible/latest/vault_guide/index.html).

Vault permet de chiffrer n’importe quel fichier de variables avec un mot de passe.
Le fonctionnement est simple :

```bash
# Chiffrer un fichier contenant des variables sensibles
ansible-vault encrypt group_vars/secrets.yml

# Lancer un playbook qui utilise des variables chiffrées
ansible-playbook -i inventory/hosts.ini playbook.yml --ask-vault-pass
```

Le fichier chiffré est commité tel quel dans votre dépôt, puis déchiffré à la volée
à l’exécution. En pratique, la répartition est la suivante : un
`group_vars/all.yml` pour la configuration publique, et un `group_vars/secrets.yml`
chiffré avec Vault pour tout ce qui est sensible.

Ce qui amène la question que je n’ai pas encore entièrement résolue : où stocker le
mot de passe de Vault lui-même ? Chez Wixiweb, nous conservons actuellement les
identifiants partagés dans un fichier KeePass. Ça fonctionne, mais avec de vraies
limites : donner le mot de passe de la base à un stagiaire pour qu’il récupère un
seul identifiant, c’est le genre de chose qui fait grincer un peu des dents à
chaque fois. On se retrouve avec un accès à tout ou à rien, ce qui n’est pas
idéal.

La bonne réponse est un gestionnaire de secrets dédié, avec un contrôle d’accès
fin. [HashiCorp Vault](https://www.vaultproject.io/) est la référence évidente, et
il existe des alternatives auto-hébergeables qui méritent d’être explorées. Je n’ai
pas encore creusé le sujet, mais c’est la prochaine étape logique une fois
l’adoption d’Ansible plus avancée. Ce sera probablement l’objet d’un autre article.

Pour l’instant, Ansible Vault couvre l’essentiel et évite de laisser des secrets en
clair dans le dépôt. Ce n’est pas toute la réponse, mais c’est une base solide pour
commencer.

## Où j’en suis, honnêtement

C’est ici que je dois être franc avec vous : ce projet n’est pas passé en
production. Je le fais tourner sur des VM de test internes, je vérifie que chaque
rôle fait ce qu’il est censé faire, mais il n’a pas encore provisionné un seul
serveur client.

La partie technique est, franchement, la plus facile. Le plus dur est de le faire
adopter en interne.

Wixiweb est une entreprise où les nouveaux outils avancent à leur propre rythme. Je
le sais d’expérience : faire migrer l’équipe de SVN vers GitLab a demandé environ
six mois de lobbying, de démonstrations et de patience pour convaincre. Les bons
outils ne se vendent pas tout seuls. Les gens ont des habitudes établies, un
processus actuel qui fonctionne (suffisamment), et une méfiance légitime envers
« le projet perso de quelqu’un qui devient le nouveau standard ». Rien à redire.

Alors, plutôt que de proposer dès le premier jour une refonte complète du
provisionnement des serveurs, je vais d’abord essayer une autre approche : choisir
un seul composant logiciel, automatiser son installation et sa configuration avec
Ansible, et le présenter à l’équipe sous la forme d’une démo concrète et peu
risquée. Un périmètre plus réduit, une validation plus facile, un retour arrière
plus simple si ça tourne mal.

Je raconterai comment ça se passe, politique interne comprise, parce qu’on parle
rarement de cette partie du métier avec honnêteté.

## Ce que je dirais à celui que j’étais

En tant que développeur web n’ayant jamais touché à l’automatisation
d’infrastructure, j’ai d’abord trouvé l’apprentissage d’Ansible un peu
intimidant. Il n’y avait pas de quoi. La syntaxe YAML est accessible, la
[documentation officielle](https://docs.ansible.com/ansible/latest/index.html) est
vraiment bonne, et le modèle mental (« décrire l’état souhaité, laisser l’outil y
parvenir ») devient vite évident dès qu’on cesse de raisonner en scripts
impératifs.

La vraie valeur n’est pas l’automatisation elle-même. C’est le passage de « suivre
ces étapes et espérer » à « définir ce qui est correct, puis le vérifier ». C’est
un autre rapport à votre infrastructure, et un rapport plus sain.

Savoir si Ansible en particulier convient à votre environnement est une autre
question. Mais si vous provisionnez encore vos serveurs avec une procédure de wiki
et un script bash auquel personne ne veut toucher, quelque chose doit changer. Le
wiki n’a jamais été conçu pour être du code exécutable. Arrêtez de faire semblant.

Je suis curieux de savoir si d’autres ont vécu ce genre de transition d’outillage
dans une petite équipe, et quel a été le vrai point de blocage. La mise en place
technique, ou l’adhésion de tous les autres ? N’hésitez pas à m’en parler sur
[Bluesky](https://bsky.app/profile/bastien.tanesie.fr).

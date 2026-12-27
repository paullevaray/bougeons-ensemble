# Journal des prompts

**Projet :** Bougeons Ensemble, site vitrine (M2 STAPS, Communication digitale)
**Auteur :** Paul Levaray
**LLM utilisé :** Claude Opus 5.6 (Anthropic), le 27 décembre 2026

**Note de méthode.** Mes messages d'origine étaient courts et j'ai répondu à une partie des questions du LLM par un formulaire. Les prompts ci-dessous sont donc réécrits après coup : ils reprennent mes demandes réelles, dans l'ordre, sous la forme complète que conseille le sujet (contexte, format, contraintes). Les réponses et les corrections décrites sont celles qui ont vraiment eu lieu.

## Étape 1 : stratégie

**Prompt 1.** « Voici les deux sujets de TP que je dois rendre. Avant de produire quoi que ce soit, pose-moi les questions dont tu as besoin sur le thème, le lieu, le public et les fichiers attendus. »
- **Apport :** quatre questions, donc un projet cadré avant la première ligne de code.
- **Limite :** le LLM ne propose que des thèmes courants. L'idée d'intervenir dans les « déserts » vient de moi.

**Prompt 2.** « Je veux une association sportive fictive à Vernon, "Bougeons Ensemble", qui fait bouger les gens dans les déserts sportifs : les jeunes comme les retraités en maison de retraite. Propose le public cible, la définition d'un lead, un pipeline chiffré et des KPI réalistes pour une petite structure. »
- **Apport :** deux personas, un pipeline de 300 visiteurs à 4 clients par mois, huit KPI avec une décision associée à chacun.
- **À corriger ou à vérifier :** Vernon a 7 gymnases, ce n'est pas un désert au sens strict. Le site vise donc les villages alentour. Les taux, tarifs et budgets sont des hypothèses, pas des données.

## Étape 2 : structure, code et formulaire

**Prompt 3.** « Code le site en HTML et CSS, avec un fichier par page, une seule feuille style.css, un menu identique partout et un affichage correct sur smartphone. La page Informations doit contenir les huit rubriques du sujet. »
- **Apport :** sept pages reliées, lisibles sans connexion.
- **Corrections :** les grands tableaux étaient coupés sur ordinateur et la page Informations débordait sur smartphone.

**Prompt 4.** « Crée dans mon navigateur le Google Forms de contact : entre 6 et 12 questions, surtout à choix multiples, avec le consentement RGPD et un message de confirmation. »
- **Apport :** 11 questions reliées à un tableur de suivi, qui permettent de distinguer un lead chaud, tiède ou froid.
- **Correction :** le téléphone était obligatoire, il est devenu facultatif. Aucune question de santé n'est posée, car ce sont des données sensibles.

## Étape 3 : design

**Prompt 5.** « Le résultat est bien, mais peaufine toute la mise en page en suivant les règles de mon skill site-design-pro. »
- **Apport :** une échelle unique d'espacements et de tailles, le jaune réservé aux boutons, un graphique du pipeline, des tableaux en fiches sur smartphone.
- **Correction :** la nouvelle page d'accueil était déséquilibrée, avec une grande image et deux plus petites de tailles différentes.

**Prompt 6.** « Réorganise la page d'accueil : la grande image et les deux petites en dessous ne sont pas équilibrées. Ne change pas le reste. »
- **Apport :** trois colonnes égales, une par public, avec des photos au même format et les prix alignés.

**Prompt 7.** « Mets-toi à la place d'un designer et améliore le logo en gardant l'idée du point central et des branches. »
- **Apport :** cinq personnes vues de dessus autour d'un point. Elles représentent les cinq villages autour de Vernon.
- **Correction :** une des pistes, à branches coudées, évoquait une croix gammée. Elle a été écartée.

**Prompt 8.** « Remplace les dessins de personnes par des photos libres de droits, pour rendre le site plus réel. »
- **Apport :** quatre photos, avec auteur, licence et lien dans la page Crédits.
- **Limite :** les photos ont été prises ailleurs et les personnes n'ont aucun lien avec le projet. C'est précisé dans les crédits.

## Vérification des informations

Les chiffres sur Vernon, l'Eure et les concurrents ont été cherchés en ligne. Les liens sont dans credits.html. L'association, ses tarifs, ses horaires, ses taux et ses budgets sont fictifs.

## Sources des images

Photos : Centre for Ageing Better et Simone Franchina, via Unsplash. Logo, carte et camionnette : dessins vectoriels générés par Claude. Détail et licences dans credits.html.

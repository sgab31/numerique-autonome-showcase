# Moteur de règles d'alerte — prototype V0

Extrait réel du moteur de NumeriqueAutonome (version privée 0.1.0, état consulté le 18 décembre 2026). Les deux fichiers TypeScript sous `src/` sont copiés à l'identique ; les tests de cet extrait ont été écrits pour la vitrine. Aucun questionnaire complet, corpus utilisateur, résultat individuel ou interface n'est distribué ici.

## Principe

Le moteur reçoit des réponses sous forme d'identifiants techniques et applique des conditions déterministes. Une alerte peut dépendre de plusieurs réponses (par exemple l'absence de solution alternative pour l'accès aux comptes). Les alertes contiennent une gravité et les identifiants des actions associées. La concentration chez un prestataire ne déclenche pas d'alerte à elle seule.

Les fonctions ne font aucun accès réseau ni lecture de fichiers. Le calcul du score global, les textes du questionnaire, les recommandations détaillées et l'interface restent hors périmètre.

## Reproduire les tests

Depuis ce dossier, avec Node.js 24 :

```sh
node --test example.test.mjs
```

Cinq tests ciblés exécutés le 18 décembre 2026 avec Node.js 24.24.0 : cinq réussis. Aucun paquet externe n'est nécessaire. Ce n'est pas une validation complète du questionnaire ni des choix de seuils. Une réponse vide n'est pas un diagnostic valide ; l'absence d'alerte ne prouve pas l'absence de risque. Ce composant ne doit pas servir seul à établir une évaluation de sécurité.

## Provenance et droits

Empreintes Git des deux sources originales : 
- `src/engine/rules.ts` : `afd5ede48b282377dd2e61160758e3c76c76a05e`
- `src/types/diagnostic.ts` : `315fc75a7bd29c564d7ce39ad0231b11ad6b6255`

Publication à titre documentaire. Aucune licence open source n'est accordée par cette publication ; les conditions de réutilisation restent à définir.

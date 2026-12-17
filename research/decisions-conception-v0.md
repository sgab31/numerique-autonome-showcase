# Autonomie et résilience numériques — décisions de conception du prototype V0

**Version publique adaptée de la note de conception DECISIONS.md, 17 décembre 2026.**

Cette note documente les choix du prototype. Elle ne constitue pas une validation scientifique du questionnaire.

## Deux axes distincts

L'autonomie (maîtrise, choix, alternatives) et la résilience (capacité de récupération) ne sont pas fusionnées en une note globale. Une moyenne ne doit pas masquer une perte irréversible ou une perte d'accès : les règles critiques plafonnent le niveau de résilience.

## Choix de scoring

- Aucun bonus ou malus automatique selon le seul emplacement de stockage. La présence de plusieurs supports n'établit pas à elle seule l'existence de copies indépendantes.
- La concentration des services n'est pas pénalisée isolément : les règles prennent aussi en compte exportabilité, alternatives et copies indépendantes.
- Une sauvegarde jamais vérifiée est distinguée d'une sauvegarde inexistante.
- Les actions proposées suivent une priorité métier explicite ; elles sont dédupliquées et limitées à trois.
- Le moteur est déterministe. Une aide future à la classification est prévue sous forme d'interface, mais n'est pas appelée par le moteur actuel.

## Confidentialité

Les réponses restent dans l'état en mémoire du navigateur. Aucun compte, stockage local persistant, requête métier, analytics ou tracker dans l'architecture documentée. L'export est produit localement. Le build ne prévoit aucune ressource distante.

## Validation et limites

Les documents du projet décrivent six profils de test. Les tests automatisés de navigateur et l'audit d'accessibilité restent à mener. Les choix de scoring, seuils et recommandations nécessitent une validation auprès de publics variés. Aucun résultat de test indépendant n'est revendiqué ici.

Source : décisions de conception du dépôt de développement NumeriqueAutonome et README du prototype V0. Adaptation publique sans code ni données personnelles.

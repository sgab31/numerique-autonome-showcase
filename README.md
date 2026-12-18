# NumeriqueAutonome

## English

V0 browser-only questionnaire assessing digital autonomy and resilience separately. React, TypeScript and Vite; deterministic scoring, six documented test profiles, local JSON/text export and printing. No account, backend, remote storage, analytics or tracker in the documented architecture.

```mermaid
flowchart LR
  Q[Questionnaire] --> E[Local scoring engine]
  E --> R[Autonomy and resilience results]
  R --> X[Local export or print]
```

Automated browser tests and an accessibility audit remain outstanding. This page documents the private prototype; no runnable release is published here.

## Français

Prototype V0 de questionnaire évaluant séparément autonomie et résilience numériques. React, TypeScript et Vite ; scoring déterministe, six profils de test documentés, export local JSON/texte et impression. Pas de compte, backend, stockage distant, analytics ni tracker dans l'architecture documentée.

Tests automatisés de navigateur et audit d'accessibilité encore à réaliser. Cette page documente le prototype privé ; aucun exécutable n'est publié ici.


[Portfolio](https://github.com/sgab31) · [Original bilingual documentation](https://github.com/sgab31/sgab31/blob/main/projects/numerique-autonome.md)

## Research and design notes / Recherche et conception

- [Décisions de conception V0](research/decisions-conception-v0.md) (FR)

## Source excerpts / Extraits de code

- [Moteur de règles d’alerte V0](examples/diagnostic-rules/) — extrait réel, documenté, cinq tests ciblés exécutés (FR).

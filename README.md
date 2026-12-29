# Agency Reporting AI

MVP de reporting mensuel en marque blanche pour agences web et marketing.

L’agence voit ses rapports clients, repère les anomalies, relit un commentaire brouillon, le corrige, puis le valide avant envoi.

> **Démo honnête :** toutes les données sont fictives. Aucune source réelle, aucune clé API et aucune IA externe ne sont connectées. Le commentaire dit « IA » dans le concept produit est ici un **brouillon simulé généré par règles** à partir des KPI, clairement étiqueté et soumis à validation humaine.

## Écrans

- `/` — dashboard agence : vue d’ensemble, recherche, filtres par statut, tri, rapports récents et anomalies.
- `/reports/[clientId]` — rapport client : KPI comparés au mois précédent, objectifs, graphique temporel SVG accessible, anomalies expliquées, commentaire brouillon modifiable et validation locale.
- `/design-system` — documentation vivante des tokens, primitives et patterns utilisés dans le produit.

## Stack

- Next.js App Router
- React
- TypeScript strict
- Tailwind CSS 4
- Vitest
- React Testing Library
- ESLint

## Architecture

```text
src/
  app/                         Routes Next.js
  design-system/
    tokens/                    Couleurs, rayons, espacements documentés
    primitives/                Button, Card, Badge, formulaires, Alert, Table…
    patterns/                  KpiCard, StatDelta, PageHeader
  features/
    reporting/
      domain/                  Types, métriques, anomalies, commentaire simulé
      application/             Cas d’usage de lecture dashboard/rapport
      infrastructure/          Données fictives de démonstration
      ui/                      Dashboard, détail rapport, graphique, badges métier
  lib/                         Formatage fr-FR et utilitaires
  test/                        Setup Testing Library
```

Le domaine est pur et testable : calcul de variation, progression vers l’objectif, détection d’anomalies et génération du brouillon ne dépendent pas de React.

## Design system

Le design system repose sur des variables CSS dans `src/app/globals.css` :

- couleurs de fond, surface, encre, accent, succès, attention et danger ;
- rayons petit, moyen, grand et pilule ;
- ombres sobres ;
- focus visibles ;
- primitives avec variantes typées ;
- patterns métier réutilisables ;
- page `/design-system` pour inspecter les composants et leurs états.

Storybook n’est pas installé dans ce premier passage, mais la structure `tokens / primitives / patterns` est prête à l’accueillir.

## Lancer le projet

Prérequis : Node.js 24 ou plus récent.

```bash
npm install
npm run dev
```

Puis ouvrir `http://localhost:3000`.

## Scripts

```bash
npm run dev        # serveur de développement
npm run build      # build de production
npm run start      # serveur de production après build
npm run typecheck  # TypeScript strict, sans émission
npm run lint       # ESLint
npm test -- --run  # tests unitaires et d’intégration, mode non interactif
npm run test:watch # tests en mode watch
```

## Tests

Les tests couvrent :

- calcul de variation KPI ;
- progression vers l’objectif ;
- formatage français ;
- détection de pic, baisse forte et objectif manqué ;
- honnêteté du commentaire brouillon simulé ;
- affichage et filtrage du dashboard ;
- état vide ;
- affichage d’un rapport, anomalie visible, édition du commentaire et validation.

## Limites actuelles

- Données 100 % fictives, codées dans `src/features/reporting/infrastructure/demo-data.ts`.
- Aucune connexion Google Analytics, Search Console, Meta, CRM ou base de données.
- Aucune vraie génération IA : le brouillon est produit par règles déterministes.
- Validation locale dans le navigateur uniquement ; aucun email, PDF ou lien client n’est envoyé.
- Pas d’authentification, de rôles, de multi-agence ou de facturation.
- Pas de déploiement configuré dans ce premier passage.

## Prochaines étapes possibles

1. Brancher une première source réelle en lecture seule, avec consentement explicite de l’agence.
2. Ajouter l’authentification et les rôles agence/client.
3. Générer un lien de rapport partageable et un export PDF.
4. Remplacer le brouillon par règles par une génération IA supervisée, avec garde-fous : chiffres sourcés, aucune invention, validation humaine obligatoire.
5. Ajouter Storybook et des tests d’accessibilité automatisés.
6. Déployer une démo publique avec données fictives clairement étiquetées.

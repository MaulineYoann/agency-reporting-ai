import { Badge } from "@/design-system/primitives/badge";
import { Button } from "@/design-system/primitives/button";
import { Card, CardContent, CardHeader } from "@/design-system/primitives/card";
import { Alert, EmptyState, Skeleton } from "@/design-system/primitives/feedback";
import { Input, Label, Select, Textarea } from "@/design-system/primitives/form";
import { Table, Td, Th } from "@/design-system/primitives/table";
import { KpiCard } from "@/design-system/patterns/kpi-card";
import { PageHeader } from "@/design-system/patterns/page-header";
import { colorTokens, radiusTokens, spacingTokens } from "@/design-system/tokens/tokens";

function Section({
  index,
  title,
  description,
  children,
}: {
  index: string;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <Card>
      <CardHeader>
        <p className="font-mono text-[11px] font-bold tracking-[0.18em] text-[var(--color-accent-strong)]">
          {index}
        </p>
        <h2 className="mt-1 text-lg font-semibold tracking-[-0.01em]">{title}</h2>
        <p className="mt-1 leading-7 text-[var(--color-muted)]">{description}</p>
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  );
}

export default function DesignSystemPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Design system vivant"
        title="Design system"
        description="Fondations du produit : couleurs, typographie, composants et patterns utilisés dans le dashboard et les rapports."
        action={<Badge tone="accent">Prêt pour Storybook</Badge>}
      />

      <Section index="01" title="Couleurs" description="Produit clair indigo : fond bleu-gris, surfaces blanches, indigo en signal, ciel en seconde série de données.">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {colorTokens.map((token) => (
            <div key={token.cssVariable} className="rounded-[var(--radius-md)] border border-[var(--color-border)] p-4">
              <div
                className="h-16 rounded-[var(--radius-sm)] border border-[var(--color-border)]"
                style={{ backgroundColor: token.value }}
                aria-hidden="true"
              />
              <p className="mt-3 font-semibold">{token.name}</p>
              <p className="text-sm text-[var(--color-muted)]">{token.value}</p>
              <code className="text-xs text-[var(--color-muted)]">{token.cssVariable}</code>
            </div>
          ))}
        </div>
      </Section>

      <div className="grid gap-4 lg:grid-cols-2">
        <Section index="02" title="Rayons" description="Rayons doux et cohérents : cartes arrondies, actions en pilule, badges de statut discrets.">
          <div className="grid grid-cols-2 gap-4">
            {radiusTokens.map((token) => (
              <div key={token.name} className="border border-[var(--color-border)] bg-[var(--color-surface-muted)] p-4" style={{ borderRadius: token.value }}>
                <p className="font-semibold">{token.name}</p>
                <p className="text-sm text-[var(--color-muted)]">{token.value}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section index="03" title="Espacements" description="Échelle simple en pixels, utilisée via les classes Tailwind du projet.">
          <div className="space-y-3">
            {spacingTokens.map((space) => (
              <div key={space} className="flex items-center gap-4">
                <span className="w-12 text-sm font-bold text-[var(--color-muted)]">{space}px</span>
                <span className="h-3 rounded-full bg-[var(--color-accent)]" style={{ width: space * 3 }} />
              </div>
            ))}
          </div>
        </Section>
      </div>

      <Section index="04" title="Typographie" description="Titres courts et semibold, chiffres tabulaires, texte secondaire lisible.">
        <div className="space-y-4">
          <p className="text-4xl font-semibold tracking-[-0.025em]">Rapport mensuel clair</p>
          <p className="text-2xl font-semibold tracking-[-0.02em]">Anomalies à expliquer</p>
          <p className="text-[2rem] leading-none font-semibold tracking-[-0.03em] tabular-nums">48 200 <span className="align-middle font-mono text-[11px] font-bold tracking-[0.14em] text-[var(--color-muted)] uppercase">chiffre KPI</span></p>
          <p className="max-w-3xl text-lg leading-8 text-[var(--color-muted)]">
            Le commentaire brouillon est simulé, modifiable et validé par l’agence avant envoi. Aucun chiffre n’est
            inventé par une IA externe dans ce MVP.
          </p>
          <p className="text-sm font-bold tracking-[0.14em] text-[var(--color-accent-strong)] uppercase">
            Libellé de section
          </p>
        </div>
      </Section>

      <Section index="05" title="Boutons et badges" description="Variantes typées, tailles, états désactivés et focus visibles.">
        <div className="flex flex-wrap gap-3">
          <Button>Primaire</Button>
          <Button variant="secondary">Secondaire</Button>
          <Button variant="ghost">Fantôme</Button>
          <Button variant="danger">Danger</Button>
          <Button disabled>Désactivé</Button>
          <Button size="sm">Petit</Button>
          <Button size="lg">Grand</Button>
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          <Badge>Neutre</Badge>
          <Badge tone="accent">Brouillon</Badge>
          <Badge tone="success">Validé</Badge>
          <Badge tone="warning">Attention</Badge>
          <Badge tone="danger">Prioritaire</Badge>
        </div>
      </Section>

      <div className="grid gap-4 lg:grid-cols-2">
        <Section index="06" title="Formulaires" description="Champs accessibles avec labels explicites et anneau de focus.">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="ds-search">Recherche</Label>
              <Input id="ds-search" placeholder="Nom du client fictif" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="ds-status">Statut</Label>
              <Select id="ds-status" defaultValue="draft">
                <option value="draft">Brouillon</option>
                <option value="validated">Validé</option>
                <option value="attention">Attention</option>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="ds-comment">Commentaire</Label>
              <Textarea id="ds-comment" defaultValue="Brouillon simulé à relire par l’agence." rows={4} />
            </div>
          </div>
        </Section>

        <Section index="07" title="Retours et états" description="Alertes, état vide et squelette de chargement.">
          <div className="space-y-4">
            <Alert tone="info" title="Information">Données fictives de démonstration.</Alert>
            <Alert tone="success" title="Succès">Rapport validé localement.</Alert>
            <Alert tone="warning" title="Attention">Une anomalie doit être expliquée.</Alert>
            <Alert tone="danger" title="Erreur">La source de données est indisponible.</Alert>
            <div className="space-y-2" aria-label="Exemple de chargement">
              <Skeleton className="h-5 w-2/3" />
              <Skeleton className="h-5 w-1/2" />
              <Skeleton className="h-24 w-full" />
            </div>
          </div>
        </Section>
      </div>

      <Section index="08" title="Patterns produit" description="Compositions réutilisées dans les écrans métier.">
        <div className="grid overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-white md:grid-cols-3 md:divide-x md:divide-[var(--color-border)]">
          <KpiCard label="Sessions" value="48 200" delta={0.233} helper="Exemple fictif, objectif dépassé." />
          <KpiCard label="Conversions" value="1 184" delta={-0.205} helper="Baisse à expliquer avant envoi." />
          <KpiCard label="Coût d’acquisition" value="42 €" delta={0.235} helper="Plus bas = meilleur." inverseDelta />
        </div>
        <div className="mt-6">
          <EmptyState
            title="Aucun rapport"
            description="État vide utilisé quand un filtre ne retourne aucun client fictif."
            action={<Button variant="secondary">Réinitialiser</Button>}
          />
        </div>
      </Section>

      <Section index="09" title="Tableau" description="Table lisible, défilement horizontal sur mobile, en-têtes explicites.">
        <Table aria-label="Exemple de tableau du design system">
          <thead>
            <tr>
              <Th>Client fictif</Th>
              <Th>Statut</Th>
              <Th>Signal</Th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <Td className="font-semibold">Atelier Lumière (fictif)</Td>
              <Td><Badge tone="warning">Attention</Badge></Td>
              <Td>Conversion en baisse malgré le trafic.</Td>
            </tr>
            <tr>
              <Td className="font-semibold">Maison Ferra (fictif)</Td>
              <Td><Badge tone="success">Validé</Badge></Td>
              <Td>Objectifs atteints.</Td>
            </tr>
          </tbody>
        </Table>
      </Section>
    </div>
  );
}

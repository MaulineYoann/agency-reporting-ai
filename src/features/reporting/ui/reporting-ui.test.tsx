import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { demoReports } from "../infrastructure/demo-data";
import { AgencyDashboard } from "./agency-dashboard";
import { ReportDetail } from "./report-detail";

describe("dashboard agence", () => {
  it("affiche les rapports fictifs et permet de filtrer", async () => {
    const user = userEvent.setup();
    render(<AgencyDashboard reports={demoReports} />);

    expect(screen.getByRole("heading", { name: /rapports clients/i })).toBeInTheDocument();
    expect(screen.getAllByText("Atelier Lumière (fictif)").length).toBeGreaterThan(0);
    expect(screen.getByText(/données 100 % fictives/i)).toBeInTheDocument();

    await user.type(screen.getByLabelText(/rechercher/i), "Nova");
    const table = within(screen.getByRole("table"));
    expect(table.getByText("Nova Santé (fictif)")).toBeInTheDocument();
    expect(table.queryByText("Atelier Lumière (fictif)")).not.toBeInTheDocument();

    await user.clear(screen.getByLabelText(/rechercher/i));
    await user.selectOptions(screen.getByLabelText(/statut/i), "validated");
    expect(table.getByText("Maison Ferra (fictif)")).toBeInTheDocument();
    expect(table.queryByText("Nova Santé (fictif)")).not.toBeInTheDocument();
  });

  it("affiche un état vide utile", async () => {
    const user = userEvent.setup();
    render(<AgencyDashboard reports={demoReports} />);

    await user.type(screen.getByLabelText(/rechercher/i), "client inexistant");
    expect(screen.getByText(/aucun rapport ne correspond/i)).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /réinitialiser les filtres/i }));
    expect(screen.getAllByText("Atelier Lumière (fictif)").length).toBeGreaterThan(0);
  });
});

describe("rapport client", () => {
  it("affiche KPI, anomalies et permet édition puis validation", async () => {
    const user = userEvent.setup();
    const report = demoReports[0]!;
    render(<ReportDetail report={report} />);

    expect(screen.getByRole("heading", { name: /atelier lumière/i })).toBeInTheDocument();
    expect(screen.getAllByText(/conversions en forte dégradation/i).length).toBeGreaterThan(0);
    expect(screen.getByText(/commentaire brouillon simulé/i)).toBeInTheDocument();

    const textarea = screen.getByLabelText(/texte du rapport/i);
    await user.clear(textarea);
    await user.type(
      textarea,
      "Texte relu par l’agence : trafic en hausse, conversion en baisse, action corrective à confirmer avec le client fictif.",
    );
    await user.click(screen.getByRole("button", { name: /valider le rapport/i }));

    expect(screen.getByText(/rapport validé/i)).toBeInTheDocument();
    expect(screen.getByText(/aucun email n’a été envoyé/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /rapport déjà validé/i })).toBeDisabled();
  });
});

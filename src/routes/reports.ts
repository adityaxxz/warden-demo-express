import type { Express } from "express";

export function registerReports(app: Express): void {
  app.get<{ year?: string }>("/reports{/:year}", (req, res) => {
    res.json({ year: req.params.year ?? "all" });
  });
}

import type { Express } from "express";

export function registerFiles(app: Express): void {
  app.get<{ splat: string[] }>("/files/{*splat}", (req, res) => {
    res.json({ path: req.params.splat.join("/") });
  });
}

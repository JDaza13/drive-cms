import { describe, expect, it } from "vitest";
import { newestFirst, parseDatedName } from "./dated-name.js";

describe("parseDatedName", () => {
  it.each([
    ["2026-10-09 Cuatro días de rodaje", { title: "Cuatro días de rodaje", date: "2026-10-09" }],
    ["2026-10-09  - Con guion", { title: "Con guion", date: "2026-10-09" }],
    ["2026-10-09 — Con raya", { title: "Con raya", date: "2026-10-09" }],
    ["2026-02-28 Último de febrero", { title: "Último de febrero", date: "2026-02-28" }],
  ])("reads %j", (name, expected) => expect(parseDatedName(name)).toEqual(expected));

  it.each([
    "Horario de diciembre",
    "2026-02-31 Fecha imposible",
    "2026-13-01 Mes imposible",
    "2026-10-09",
    "2026-10-09Pegado",
    "9-10-2026 Otro formato",
    "Noticia del 2026-10-09",
  ])("leaves %j as the title", (name) => expect(parseDatedName(name)).toEqual({ title: name }));
});

describe("newestFirst", () => {
  it("uses the name's date, then createdTime, and keeps ties in order", () => {
    const files = [
      { name: "a", createdTime: "2026-06-01T00:00:00Z" },
      { name: "2026-10-09 b", createdTime: "2026-01-01T00:00:00Z" },
      { name: "2026-05-10 c", createdTime: "2026-12-01T00:00:00Z" },
      { name: "2026-10-09 d", createdTime: "2026-01-02T00:00:00Z" },
    ];
    expect(newestFirst(files).map((f) => f.name)).toEqual(["2026-10-09 b", "2026-10-09 d", "a", "2026-05-10 c"]);
  });
});

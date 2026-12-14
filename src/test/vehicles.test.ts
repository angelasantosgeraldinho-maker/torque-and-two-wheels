import { describe, expect, it } from "vitest";

import inventory from "@/data/veiculos.json";
import { fullVehicleName, vehicles } from "@/lib/vehicles";

const expectedNames = [
  "RAM 2500 Laramie Night Edition",
  "Volkswagen Amarok Extreme",
  "Porsche 718",
  "Ducati Panigale V4S",
  "BMW S1000RR",
];

describe("vitrine M Motors", () => {
  it("apresenta exatamente os cinco veículos solicitados", () => {
    expect(vehicles.map(fullVehicleName)).toEqual(expectedNames);
  });

  it.each(inventory)("não expõe preço para $slug", (vehicle) => {
    expect(vehicle).not.toHaveProperty("preco");
    expect(vehicle).not.toHaveProperty("price");
  });

  it("mantém quilometragem desconhecida sem inventar valores", () => {
    expect(vehicles.every((vehicle) => vehicle.km === null)).toBe(true);
  });
});

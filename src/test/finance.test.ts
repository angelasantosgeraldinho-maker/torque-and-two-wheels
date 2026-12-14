import { describe, expect, it } from "vitest";

import { calculateInstallment } from "@/lib/finance";

describe("simulador de financiamento", () => {
  it("divide o saldo igualmente quando a taxa informada é zero", () => {
    expect(calculateInstallment(100000, 20000, 40, 0)).toBe(2000);
  });

  it("calcula uma parcela Price com os valores informados pelo visitante", () => {
    expect(calculateInstallment(100000, 20000, 36, 1)).toBeCloseTo(2657.43, 2);
  });

  it("não calcula quando a entrada cobre todo o valor", () => {
    expect(calculateInstallment(100000, 100000, 36, 1)).toBeNull();
  });
});

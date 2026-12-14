import bmwS1000rr from "@/assets/bmw-s1000rr.webp";
import ducatiPanigale from "@/assets/ducati-panigale-v4s.webp";
import porsche718 from "@/assets/porsche-718.webp";
import ram2500 from "@/assets/ram-2500-night-edition.webp";
import amarokExtreme from "@/assets/volkswagen-amarok-extreme-2025.webp";
import inventory from "@/data/veiculos.json";

const images: Record<string, string> = {
  "bmw-s1000rr": bmwS1000rr,
  "ducati-panigale-v4s": ducatiPanigale,
  "porsche-718": porsche718,
  "ram-2500-night-edition": ram2500,
  "volkswagen-amarok-extreme-2025": amarokExtreme,
};

export type Vehicle = (typeof inventory)[number] & { imageUrl: string };

export const vehicles: Vehicle[] = inventory.map((vehicle) => ({
  ...vehicle,
  imageUrl: images[vehicle.imagem] ?? ram2500,
}));

export function getVehicle(slug: string) {
  return vehicles.find((vehicle) => vehicle.slug === slug);
}

export function fullVehicleName(vehicle: (typeof inventory)[number]) {
  return [vehicle.marca, vehicle.modelo, vehicle.versao].filter(Boolean).join(" ");
}

export function vehicleImageAlt(vehicle: (typeof inventory)[number]) {
  return `Foto ilustrativa de ${fullVehicleName(vehicle)}`;
}

export const siteConfig = {
  name: "M Motors",
  legalName: "M Motors Quality Car Ltda",
  tradeName: "Quality Motors",
  cnpj: "02.238.150/0001-63",
  foundedYear: 1997,
  phoneDisplay: "(44) 99977-3208",
  whatsapp: "5544999773208",
  instagram: "mmotorsqualitycar",
  instagramUrl: "https://www.instagram.com/mmotorsqualitycar/",
  address: "Avenida Paraíba, 1267, Sala 01, Zona 03, Cianorte/PR",
  postalCode: "87209-128",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Avenida%20Para%C3%ADba%2C%201267%2C%20Sala%2001%2C%20Zona%2003%2C%20Cianorte%20PR%2087209-128",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=Avenida%20Para%C3%ADba%2C%201267%2C%20Sala%2001%2C%20Zona%2003%2C%20Cianorte%20PR%2087209-128&output=embed",
  // Edite estes campos quando a empresa informar os dados oficiais.
  openingHours: "",
  email: "",
} as const;

export function whatsappUrl(message: string) {
  return `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function vehicleName(vehicle: {
  marca: string;
  modelo: string;
  versao: string | null;
}) {
  return [vehicle.marca, vehicle.modelo, vehicle.versao].filter(Boolean).join(" ");
}

export function vehicleInterestMessage(name: string) {
  return `Olá, M Motors! Tenho interesse no ${name}. Gostaria de receber mais informações sobre o veículo.`;
}

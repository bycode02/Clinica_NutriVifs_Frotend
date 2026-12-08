export type Producto = {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  image: string;
  activeIngredient: string;
  species: string;
};

export const FILTROS_PRECIO = [
  { value: "todos", label: "Todos los precios" },
  { value: "0-5000", label: "Hasta $5.000" },
  { value: "5001-10000", label: "$5.001 - $10.000" },
  { value: "10001-20000", label: "$10.001 - $20.000" },
  { value: "20001-mas", label: "Más de $20.000" },
];

export const DESTACADOS = ["ME001", "ME002", "ME003", "ME004"];

export function imagenProducto(file: string) {
  return file ? `/img/${encodeURI(file)}` : "";
}

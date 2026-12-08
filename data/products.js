export const categories = [
  { id: "all", label: "hamısı" },
  { id: "outerwear", label: "üst geyim" },
  { id: "knit", label: "kazak & hudi" },
  { id: "trousers", label: "şalvar" },
  { id: "suits", label: "kostyum" },
];

export const products = [
  {
    id: "zamsa-jacket",
    name: "Zamşa parça jacket",
    category: "outerwear",
    image: "/images/products/zamsa-jacket.jpg",
    colors: ["Haki", "Qəhvəyi"],
  },
  {
    id: "oversize-palto",
    name: "Oversize palto",
    category: "outerwear",
    image: "/images/products/oversize-palto.jpg",
    colors: ["Qara"],
  },
  {
    id: "boz-palto",
    name: "Boz palto",
    category: "outerwear",
    image: "/images/products/boz-palto.jpg",
    colors: ["Boz"],
    bothBranches: true,
  },
  {
    id: "yun-godekce",
    name: "Yun gödəkçə",
    category: "outerwear",
    image: "/images/products/yun-godekce.jpg",
    colors: ["Boz"],
    bothBranches: true,
  },
  {
    id: "henley",
    name: "Henley yaxa kazak",
    category: "knit",
    image: "/images/products/henley.jpg",
    colors: ["Qara", "Boz", "Bej", "Qəhvəyi"],
  },
  {
    id: "kapuslu-dest",
    name: "Dəmir detallı kapüşonlu dəst",
    category: "knit",
    image: "/images/products/kapuslu-dest.jpg",
    colors: ["Boz"],
  },
  {
    id: "parca-baggy",
    name: "Parça baggy şalvar",
    category: "trousers",
    image: "/images/products/parca-baggy.jpg",
    colors: ["Tünd göy"],
    bothBranches: true,
  },
  {
    id: "oversize-kostyum",
    name: "Oversize kostyum",
    category: "suits",
    image: "/images/products/oversize-kostyum.jpg",
    colors: ["Tünd göy"],
  },
];

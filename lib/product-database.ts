export interface Product {
  id: number
  name: string
  brand: "Garnier" | "Nivea" | "Ponds" | "Conatural" | "Vince"
  price: number
  benefit: string
  why_en: string
  why_ur: string
  conditions: string[]
  darazLink: string
  image: string
  type: "skin" | "lip"
}

export const products: Product[] = [
  {
    id: 1,
    name: "Neem Face Wash",
    brand: "Garnier",
    price: 450,
    benefit: "Anti-acne cleansing",
    why_en: "Neem extract fights acne-causing bacteria and removes excess oil",
    why_ur: "Neem کا نچوڑ مہاسے کی بیماری والے جرثوموں سے لڑتا ہے",
    conditions: ["acne", "oilytzone"],
    darazLink: "https://www.daraz.pk/products/search/garnier%20neem%20face%20wash",
    image: "/garnier-neem-face-wash.jpg",
    type: "skin",
  },
  {
    id: 2,
    name: "Oil Control Moisturizer",
    brand: "Nivea",
    price: 650,
    benefit: "Hydrates without adding shine",
    why_en: "Lightweight formula with mattifying agents controls T-zone oil",
    why_ur: "ہلکا فارمولا T-Zone کے تیل کو کنٹرول کرتا ہے",
    conditions: ["oilytzone", "dryness"],
    darazLink: "https://www.daraz.pk/products/search/nivea%20oil%20control",
    image: "/nivea-oil-control-moisturizer.jpg",
    type: "skin",
  },
  {
    id: 3,
    name: "Dark Spot Cream",
    brand: "Ponds",
    price: 750,
    benefit: "Fades dark spots and hyperpigmentation",
    why_en: "Vitamin B3 and Niacinamide (5x concentration) reduces melanin spots",
    why_ur: "Niacinamide سیاہ دھبوں کو کم کرتا ہے",
    conditions: ["darkspots"],
    darazLink: "https://www.daraz.pk/products/search/ponds%20dark%20spot",
    image: "/ponds-dark-spot-cream.jpg",
    type: "skin",
  },
  {
    id: 4,
    name: "Hyaluronic Acid Serum",
    brand: "Conatural",
    price: 550,
    benefit: "Deep hydration and plumping",
    why_en: "Hyaluronic acid holds 1000x its weight in water for intense hydration",
    why_ur: "گہری نمی بخش اور جلد کو کشادہ کرتا ہے",
    conditions: ["dryness", "lipdryness"],
    darazLink: "https://www.daraz.pk/products/search/conatural%20hyaluronic",
    image: "/conatural-hyaluronic-acid-serum.jpg",
    type: "skin",
  },
  {
    id: 5,
    name: "Vitamin C Brightening Mask",
    brand: "Vince",
    price: 890,
    benefit: "Brightens and evens skin tone",
    why_en: "Vitamin C and botanical extracts brighten dark spots and boost radiance",
    why_ur: "Vitamin C جلد کو روشن اور برابر بناتا ہے",
    conditions: ["darkspots", "acne"],
    darazLink: "https://www.daraz.pk/products/search/vince%20vitamin%20c",
    image: "/vince-vitamin-c-mask.jpg",
    type: "skin",
  },
  {
    id: 6,
    name: "Lip Balm SPF 30",
    brand: "Garnier",
    price: 350,
    benefit: "Protects and moisturizes lips",
    why_en: "SPF 30 shields from UV damage while natural oils keep lips soft and supple",
    why_ur: "UV کی حفاظت اور قدرتی تیل لب کو نرم رکھتے ہیں",
    conditions: ["lip_dryness", "lip_chapping"],
    darazLink: "https://www.daraz.pk/products/search/garnier%20lip%20balm",
    image: "/garnier-lip-balm-spf.jpg",
    type: "lip",
  },
  {
    id: 7,
    name: "Honey Lip Care",
    brand: "Ponds",
    price: 420,
    benefit: "Rich moisturizing lip treatment",
    why_en: "Natural honey and vitamin E heal cracked lips and restore smoothness",
    why_ur: "شہد اور Vitamin E بدحال لبوں کو بھرتے ہیں",
    conditions: ["lip_dryness", "lip_dullness"],
    darazLink: "https://www.daraz.pk/products/search/ponds%20honey%20lip",
    image: "/ponds-honey-lip-care.jpg",
    type: "lip",
  },
  {
    id: 8,
    name: "Rose Lip Butter",
    brand: "Conatural",
    price: 380,
    benefit: "Softens and tints lips naturally",
    why_en: "Rose extracts with shea butter provide deep nourishment and natural color",
    why_ur: "گلاب کے نچوڑ سے لب نرم اور رنگین ہوتے ہیں",
    conditions: ["lip_dryness", "lip_dullness"],
    darazLink: "https://www.daraz.pk/products/search/conatural%20rose%20lip",
    image: "/conatural-rose-lip-butter.jpg",
    type: "lip",
  },
]

export function getProductsByConditions(conditions: string[]): Product[] {
  const productSet = new Set<number>()

  conditions.forEach((condition) => {
    products.forEach((product) => {
      if (product.conditions.includes(condition)) {
        productSet.add(product.id)
      }
    })
  })

  return Array.from(productSet)
    .map((id) => products.find((p) => p.id === id)!)
    .slice(0, 5)
}

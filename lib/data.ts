// Company info
export const companyInfo = {
  name: "ADA Ceramics",
  legalEntity: "Chaozhou Ada Ceramics Co., Ltd.",
  registrationNumber: "91445103MAC46QQ284",
  registrationDate: "2022-11-10",
  tagline: "Ceramic Tableware Manufacturer",
  email: "sukichoi@adaceramics.com",
  phone: "+86 15919512131",
  address: {
    line1: "Tangbian, Shuanggang Village",
    line2: "Fengtang Town, Chao'an District",
    line3: "Chaozhou, Guangdong Province, China 515646",
  },
  businessHours: "Monday - Saturday, 9:00 AM - 6:00 PM (GMT+8)",
  factory: {
    area: "5,000 m2",
    team: "50-100 person team",
    productionLines: "3",
    stockMoq: "500 pieces",
    customMoq: "1,000-3,000 pieces",
    qualityRecords: "batch inspection records for every order",
  },
}

// Food-contact documentation
export const foodContactReports = [
  {
    id: "food-contact-reports",
    name: "FDA / LFGB",
    fullName: "Third-party food-contact test reports",
    description:
      "Third-party food-contact test reports (FDA / LFGB) with report number, issuing lab and test date on request.",
  },
]

// ✅ 产品数据（必须加这个，否则详情页报错）
export const products = [
  {
    id: "492e2698-07c8-48c1-a0d5-1ff2bc75b0bd",
    name: "White High-temp Porcelain Dinner Set",
    description: "Premium food grade ceramic dinner set for home and restaurant use.",
    material: "High-temperature Porcelain",
    size: "Customizable",
    moq: "1000 pcs",
    foodContactDocumentation: "Third-party food-contact test reports (FDA / LFGB) with report number, issuing lab and test date on request.",
    image: "/images/product1.jpg"
  },
  {
    id: "2",
    name: "Custom Ceramic Coffee Mug",
    description: "Eco-friendly ceramic mug with custom logo printing.",
    material: "Ceramic",
    size: "300ml / 400ml",
    moq: "2000 pcs",
    foodContactDocumentation: "Third-party food-contact test reports (FDA / LFGB) with report number, issuing lab and test date on request.",
    image: "/images/product2.jpg"
  },
  {
    id: "3",
    name: "Ceramic Bowl Set",
    description: "Durable ceramic bowl set for kitchen use.",
    material: "Ceramic",
    size: "4.5/5/6 inch",
    moq: "3000 pcs",
    foodContactDocumentation: "Third-party food-contact test reports (FDA / LFGB) with report number, issuing lab and test date on request.",
    image: "/images/product3.jpg"
  }
]

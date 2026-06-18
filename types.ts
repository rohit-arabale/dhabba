export interface MenuItem {
  id: string;
  hindiName: string;
  englishName: string;
  description: string;
  price: number;
  isVegetarian: boolean;
  spicinessLevel?: 1 | 2 | 3; // 1 = mild, 3 = hot
}

export interface MenuCategory {
  id: string;
  titleHindi: string;
  titleEnglish: string;
  items: MenuItem[];
}
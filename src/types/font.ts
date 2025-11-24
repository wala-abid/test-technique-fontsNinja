export interface FontPrice {
  formatedPrice: string;
  amount: number;
  currency: string;
}

export interface Foundry {
  id: string;
  name: string;
  totalFamilies: number;
}

export interface FontImage {
  svg: string;
  width: number;
  height: number;
}

export interface FontFamily {
  idFont: number;
  url: string;
  price?: FontPrice;
  idRegularFont?: number;
  idFamily: string;
  name: string;
  totalFonts: number;
  foundry: Foundry;
  images: {
    alphabet: FontImage;
    pangram?: FontImage;
  };
}

export interface FontFamiliesResponse {
  families: FontFamily[];
  totalFamilies: number;
}

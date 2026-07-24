export type Locale = "tr" | "en";

export type CategoryItem = {
  tr: string;
  en: string;
};

export const CATEGORIES: readonly CategoryItem[] = [
  { tr: "Meyveler", en: "Fruits" },
  { tr: "Sebzeler", en: "Vegetables" },
  { tr: "Hayvanlar", en: "Animals" },
  { tr: "Kuşlar", en: "Birds" },
  { tr: "Balıklar", en: "Fish" },
  { tr: "Böcekler", en: "Insects" },
  { tr: "Evcil hayvanlar", en: "Pets" },
  { tr: "Köpek ırkları", en: "Dog breeds" },
  { tr: "Kedi ırkları", en: "Cat breeds" },
  { tr: "Ülkeler", en: "Countries" },
  { tr: "Şehirler", en: "Cities" },
  { tr: "Başkentler", en: "Capitals" },
  { tr: "Dağlar", en: "Mountains" },
  { tr: "Nehirler", en: "Rivers" },
  { tr: "Denizler", en: "Seas" },
  { tr: "Meslekler", en: "Jobs" },
  { tr: "Spor dalları", en: "Sports" },
  { tr: "Futbol takımları", en: "Soccer teams" },
  { tr: "Futbolcular", en: "Soccer players" },
  { tr: "Basketbolcular", en: "Basketball players" },
  { tr: "Olimpiyat sporları", en: "Olympic sports" },
  { tr: "Film isimleri", en: "Movie titles" },
  { tr: "Dizi isimleri", en: "TV show titles" },
  { tr: "Çizgi film karakterleri", en: "Cartoon characters" },
  { tr: "Süper kahramanlar", en: "Superheroes" },
  { tr: "Disney karakterleri", en: "Disney characters" },
  { tr: "Pokémonlar", en: "Pokémon" },
  { tr: "Video oyunları", en: "Video games" },
  { tr: "Müzik türleri", en: "Music genres" },
  { tr: "Şarkıcılar", en: "Singers" },
  { tr: "Müzik grupları", en: "Music bands" },
  { tr: "Müzik aletleri", en: "Musical instruments" },
  { tr: "Pizza malzemeleri", en: "Pizza toppings" },
  { tr: "Tatlılar", en: "Desserts" },
  { tr: "İçecekler", en: "Drinks" },
  { tr: "Dondurma çeşitleri", en: "Ice cream flavors" },
  { tr: "Peynir çeşitleri", en: "Cheese types" },
  { tr: "Kahvaltılık yiyecekler", en: "Breakfast foods" },
  { tr: "Restoran zincirleri", en: "Restaurant chains" },
  { tr: "Mutfakta bulunan eşyalar", en: "Kitchen items" },
  { tr: "Banyoda bulunan eşyalar", en: "Bathroom items" },
  { tr: "Sınıfta bulunan eşyalar", en: "Classroom items" },
  { tr: "Arabada bulunan eşyalar", en: "Car items" },
  { tr: "Plajda bulunan şeyler", en: "Things at the beach" },
  { tr: "Tatilde valize konulan eşyalar", en: "Things packed for vacation" },
  { tr: "Giyim eşyaları", en: "Clothing" },
  { tr: "Ayakkabı çeşitleri", en: "Shoe types" },
  { tr: "Renkler", en: "Colors" },
  { tr: "Çiçekler", en: "Flowers" },
  { tr: "Ağaç türleri", en: "Tree types" },
] as const;

export function categoryLabel(category: CategoryItem, locale: Locale): string {
  return category[locale];
}

export type HomePageData = {
  hero: HeroData;
}

export type HeroData = {
  titre: string;
  sousTitreHome: string;
  imageDeFondHome: {
    node: {
      filePath: string;
    };
  };
};
import { BASE_URL } from "@/shared/constants/url";
import { HomePageData } from "@/shared/types/home";

type HeroProps = {
  hero: HomePageData;
};
const HeroHome = ({ hero }: HeroProps) => {
  console.log(hero.hero.titre);
  return (
    <div className="w-full h-screen bg-no-repeat bg-cover relative flex flex-col items-center justify-center" style={{ backgroundImage: `url(${BASE_URL + hero.hero.imageDeFondHome.node.filePath})` }}>
      <div className="absolute inset-0 bg-black/80 z-0"></div>
      <div className="container relative z-10">
        <div className="flex flex-col items-center justify-center  text-center h-full py-8">
          <h1 className="text-3xl lg:text-2xl font-bold text-white uppercase">{hero.hero.titre}</h1>
          <div className="mt-4 text-white max-w-3xl mx-auto" dangerouslySetInnerHTML={{ __html: hero.hero.sousTitreHome }} />
        </div>
      </div>
    </div>
  )
}

export default HeroHome
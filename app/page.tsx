import HeroHome from "@/components/hero";
import ProductCard from "@/components/product-card";
import { fetchPage, fetchQuery } from "@/lib/queries";
import { HomePageData } from "@/shared/types/home";

export default async function Home() {
  const heroData = await fetchPage<HomePageData>("/", `
    hero {
      titre
      sousTitreHome
        imageDeFondHome {
          node {
            filePath
          }
        }
      }
  `);
  const products = await fetchQuery<{
    products: { nodes: any[] };
  }>(`
    query GetProducts {
      products {
        nodes {
          id
          title
          totalSales
          slug
          status
          ... on SimpleProduct {
            id
            stockQuantity
            stockStatus
            regularPrice(format: RAW)
            price(format: RAW)
            salePrice(format: RAW)
            featuredImage {
              node {
                filePath
              }
            }
          }
        }
      }
    }
  `);
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <HeroHome hero={heroData} />
      <div className="container mx-auto py-8">
        <h2 className="text-2xl font-bold mb-4">Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.products.nodes.map((product) => (
            <div key={product.id}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

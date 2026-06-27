export type Product = {
  id: string;
  title: string;
  slug: string;
  totalSales: number;
  price: string;
  salePrice: string | null;
  regularPrice: string;
  status: string;
  stockQuantity: number;
  stockStatus: string;
  featuredImage: FeaturedImage;
}

type FeaturedImage = {
  node: {
    filePath: string;
  };
};
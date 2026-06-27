import { BASE_URL } from "@/shared/constants/url";
import { Product } from "@/shared/types/product";
import { formatMoney } from "@/shared/usecase/format-money";

type ProductCardProps = {
  product: Product;
};
const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <div className="rounded-lg overflow-hidden shadow hover:shadow-lg transition-shadow duration-300 cursor-pointer">
      <div className="w-full bg-white h-80 overflow-hidden">
        <img src={BASE_URL + product.featuredImage.node.filePath} alt={product.title} className="w-full h-full object-cover hover:scale-105 duration-300" />
      </div>
      <div className="p-4">
        <h3 className="text-lg font-bold">{product.title}</h3>
        <div className="flex justify-between items-center">
          <p className="">{formatMoney(product.price)}</p>
          {product.salePrice && (
            <p className="text-[12px] line-through">{formatMoney(product.regularPrice)}</p>
          )}
        </div>
      </div>
    </div>
  )
}

export default ProductCard
import { products } from "../../../data/products";
import CollectionHeader from "./CollectionHeader";
import CollectionProduct from "./CollectionProduct";

export default function CollectionSection() {
  return (
    <section
      id="collection"
      aria-labelledby="collection-heading"
      className="overflow-clip bg-background py-28 sm:py-36 lg:py-48"
    >
      <div className="mx-auto w-full max-w-[80rem] px-6 sm:px-10 lg:px-16 xl:px-20">
        <CollectionHeader />

        <div className="mt-20 grid grid-cols-1 gap-y-24 sm:mt-28 sm:gap-y-32 md:grid-cols-2 md:gap-x-14 md:gap-y-36 lg:mt-40 lg:gap-x-24 lg:gap-y-44">
          {products.map((product, index) => (
            <CollectionProduct
              key={product.id}
              product={product}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

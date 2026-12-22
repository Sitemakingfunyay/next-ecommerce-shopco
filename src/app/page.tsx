import ProductListSec from "@/components/common/ProductListSec";
import Brands from "@/components/homepage/Brands";
import DressStyle from "@/components/homepage/DressStyle";
import Header from "@/components/homepage/Header";
import Reviews from "@/components/homepage/Reviews";
import { Product } from "@/types/product.types";
import { Review } from "@/types/review.types";

const makeProduct = (id:number,title:string,image:string,price:number,rating:number,discount=0): Product => ({
  id,
  title,
  srcUrl: `/images/${image}`,
  gallery: [`/images/${image}`],
  price,
  discount: { amount: 0, percentage: discount },
  rating,
});

export const newArrivalsData: Product[] = [
  makeProduct(1,"Rudolph Ugly Christmas Sweater","pic1.png",120,4.5),
  makeProduct(2,"Santa T-Shirt","pic2.png",26,4,20),
  makeProduct(3,"Checkered Shirt","pic3.png",180,4.5),
  makeProduct(4,"Striped Sleeve T-Shirt","pic4.png",160,4.5,30),
  makeProduct(16,"Camille Satin Slip Midi Dress","pic16.png",90,4.8),
  makeProduct(17,"Blue Cozy Jeans","pic17.png",70,4.6),
  makeProduct(20,"Latest Graphic Shirt","pic13.png",55,4.7),
];

export const topSellingData: Product[] = [
  makeProduct(5,"Vertical Striped Shirt","pic5.png",232,5,20),
  makeProduct(6,"Courage Graphic T-Shirt","pic6.png",145,4),
  makeProduct(7,"Loose Fit Bermuda Shorts","pic7.png",80,3),
  makeProduct(8,"Faded Skinny Jeans","pic8.png",210,4.5),
  makeProduct(18,"Classic Hoodie","pic18.png",75,4.7),
  makeProduct(19,"Streetwear Jacket","pic19.png",130,4.6),
];

export const relatedProductData: Product[] = [
  makeProduct(12,"Polo with Contrast Trims","pic12.png",242,4,20),
  makeProduct(13,"Gradient Graphic T-Shirt","pic13.png",145,3.5),
  makeProduct(14,"Polo with Tipping Details","pic14.png",180,4.5),
  makeProduct(15,"Black Striped T-Shirt","pic15.png",150,5,30),
  makeProduct(21,"Modern Casual Shirt","pic13.png",65,4.8),
];

export const reviewsData: Review[] = [
  {id:1,user:"Alex K.",content:"Great quality and amazing style. Shop.co has become my favorite clothing store.",rating:5,date:"August 14, 2023"},
  {id:2,user:"Sarah M.",content:"The designs are stylish and the clothes feel great.",rating:5,date:"August 15, 2023"},
  {id:3,user:"Ethan R.",content:"Excellent fit and modern designs.",rating:5,date:"August 16, 2023"},
];

export default function Home() {
  return (
    <>
      <Header />
      <Brands />
      <main className="my-[50px] sm:my-[72px]">
        <ProductListSec title="NEW ARRIVALS" data={newArrivalsData} viewAllLink="/shop#new-arrivals" />
        <div className="max-w-frame mx-auto px-4 xl:px-0"><hr className="h-[1px] border-t-black/10 my-10 sm:my-16" /></div>
        <ProductListSec title="TOP SELLING" data={topSellingData} viewAllLink="/shop#top-selling" />
        <div className="mb-[50px] sm:mb-20"><DressStyle /></div>
        <Reviews data={reviewsData} />
      </main>
    </>
  );
}

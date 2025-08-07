"use client";
import Image, { StaticImageData } from "next/image";
import { useEffect, useState } from "react";
import Permanent from "@/app/assets/permanent.png";
import One from "@/app/assets/1.avif";
import Two from "@/app/assets/2.avif";
import Three from "@/app/assets/3.avif";
import Four from "@/app/assets/4.avif";
import Five from "@/app/assets/5.avif";
import Six from "@/app/assets/6.avif";
import Seven from "@/app/assets/7.avif";
import Eight from "@/app/assets/8.avif";
import Nine from "@/app/assets/9.avif";
import Ten from "@/app/assets/10.avif";
import Eleven from "@/app/assets/11.avif";
import Twelve from "@/app/assets/12.avif";
import Thirteen from "@/app/assets/13.avif";
import Fourteen from "@/app/assets/14.avif";
import Fifteen from "@/app/assets/15.avif";
import Sixteen from "@/app/assets/16.avif";
import Seventeen from "@/app/assets/17.avif";
import Eighteen from "@/app/assets/18.avif";
import Nineteen from "@/app/assets/19.avif";
import Twenty from "@/app/assets/20.avif";
import TwentyOne from "@/app/assets/21.avif";

// get 2 images from 1 - 22 from assets
const Images: { src: StaticImageData; alt: string }[] = [
  { src: Permanent, alt: "Image 1" },
  { src: One, alt: "Image 2" },
  { src: Two, alt: "Image 3" },
  { src: Three, alt: "Image 4" },
  { src: Four, alt: "Image 5" },
  { src: Five, alt: "Image 6" },
  { src: Six, alt: "Image 7" },
  { src: Seven, alt: "Image 8" },
  { src: Eight, alt: "Image 9" },
  { src: Nine, alt: "Image 10" },
  { src: Ten, alt: "Image 11" },
  { src: Eleven, alt: "Image 12" },
  { src: Twelve, alt: "Image 13" },
  { src: Thirteen, alt: "Image 14" },
  { src: Fourteen, alt: "Image 15" },
  { src: Fifteen, alt: "Image 16" },
  { src: Sixteen, alt: "Image 17" },
  { src: Seventeen, alt: "Image 18" },
  { src: Eighteen, alt: "Image 19" },
  { src: Nineteen, alt: "Image 20" },
  { src: Twenty, alt: "Image 21" },
  { src: TwentyOne, alt: "Image 22" },
];

const ThreeImagesSection = () => {
  const [images, setImages] = useState<{ src: StaticImageData; alt: string }[]>(
    []
  );

  useEffect(() => {
    // Get the permanent image (first item)
    const permanentImage = Images[0];

    // Get all other images except the permanent one
    const otherImages = Images.slice(1);

    // Select 2 random images from the remaining ones
    const randomImages = [...otherImages]
      .sort(() => 0.5 - Math.random())
      .slice(0, 2);

    // Combine permanent with random images
    const allImages = [permanentImage, ...randomImages];

    // Shuffle the array (but keep permanent image first if needed)
    // If you want permanent to always be first, remove this shuffle
    allImages.sort(() => Math.random() - 0.5);

    setImages(allImages);
  }, []);
  return (
    <section className="px-2 mt-6">
      <div className="md:grid md:grid-cols-3 md:gap-2 flex flex-wrap justify-center gap-2">
        {images.map((image, index) => (
          <div key={index} className="group w-[103px] md:w-auto relative">
            <div className="aspect-w-4 aspect-h-3 overflow-hidden ">
              <Image
                src={image.src}
                alt={image.alt}
                width={400}
                height={300}
                className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ThreeImagesSection;

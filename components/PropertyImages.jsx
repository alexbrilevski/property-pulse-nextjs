'use client';
import Image from 'next/image';
import { Gallery, Item } from 'react-photoswipe-gallery';
import 'photoswipe/dist/photoswipe.css';

const PropertyImages = ({ images }) => {
  return (
    <section className="bg-blue-50 p-4">
      <Gallery>
        <div className="container mx-auto">
          {images.length === 1 ? (
            <Item original={images[0]} thumbnail={images[0]} width={1280} height={720}>
              {({ ref, open }) => (
                <Image
                  src={images[0]}
                  ref={ref}
                  onClick={open}
                  alt=""
                  className="object-cover h-[400px] mx-auto rounded-xl"
                  width={1800}
                  height={400}
                />
              )}
            </Item>
          ) : (
            <div className="grid grid-cols-2 gap-4">
              {images.map((image, index) => (
                <div
                  key={index}
                  className={`
                  ${images.length === 3 && index === 2 ? 'col-span-2' : 'col-span-1'}
                `}
                >
                  <Item original={image} thumbnail={image} width={1280} height={720}>
                    {({ ref, open }) => (
                      <Image
                        src={image}
                        ref={ref}
                        onClick={open}
                        alt=""
                        className="object-cover h-[400px] w-full rounded-xl cursor-pointer"
                        width={1800}
                        height={400}
                      />
                    )}
                  </Item>
                </div>
              ))}
            </div>
          )}
        </div>
      </Gallery>
    </section>
  );
};

export default PropertyImages;

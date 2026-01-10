"use client";

import { motion } from "framer-motion";
import { Carousel, CarouselContent, CarouselItem } from "../ui/carousel";
import { Card, CardContent } from "../ui/card";
import Autoplay from "embla-carousel-autoplay";
import { useRef } from "react";
import { SpinnerButton } from "../common/Loader";

export default function Preview() {
  const plugin = useRef(Autoplay({ delay: 1000, stopOnInteraction: true }));

  return (
    <section className="container mx-auto px-6 py-20">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="rounded-2xl border
          border-zinc-200 dark:border-zinc-800"
      >
        <h1 className="font-mono font-bold dark:text-zinc-300 text-gray-900 text-xl text-center p-5">
          future products
        </h1>

        <Carousel
          opts={{
            loop: false,
          }}
          plugins={[plugin.current]}
          className="relative w-full p-10"
          onMouseEnter={plugin.current.stop}
          onMouseLeave={plugin.current.reset}
        >
          <CarouselContent>
            {Array.from({ length: 5 }).map((_, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                <Card>
                  <CardContent className="flex aspect-square items-center justify-center p-6">
                    <SpinnerButton />
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </motion.div>
    </section>
  );
}

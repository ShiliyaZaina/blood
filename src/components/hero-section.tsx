import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function HeroSection() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-image');

  return (
    <section className="relative w-full h-[40vh] min-h-[300px] flex items-center justify-center text-center text-white overflow-hidden">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          data-ai-hint={heroImage.imageHint}
          priority
        />
      )}
      <div className="absolute inset-0 bg-primary/70" />
      <div className="relative z-10 max-w-4xl px-4">
        <h1 className="text-4xl font-headline font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
          Every Drop Counts.
        </h1>
        <p className="mt-4 text-lg text-primary-foreground sm:text-xl">
          Find Blood Across Kerala Instantly.
        </p>
      </div>
    </section>
  );
}

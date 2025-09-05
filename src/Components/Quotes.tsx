import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';

const Quotes = () => {
  const [emblaRef] = useEmblaCarousel({ loop: true }, [
    Autoplay({ delay: 6000, stopOnInteraction: false }),
  ]);

  return (
    <div className="embla" ref={emblaRef}>
      <div className="embla__container">
        <div className="embla__slide flex justify-center items-center p-4 md:p-0 bg-gradient-to-br from-[rgb(255,250,230)] to-white py-10 text-[1.5rem] md:text-[2.5rem]  font-semibold text-green-800 dancingScript"><div>Try to run, if you can't run,then walk ,or else atleast crawl.<div className='leading-none'>But do not stop, keep moving</div></div></div>
        <div className="embla__slide flex justify-center items-center p-4 md:p-0 bg-gradient-to-tl from-[rgb(255,250,230)] to-white py-10 text-[1.5rem] md:text-[2.5rem]  font-semibold text-green-800 dancingScript"><div>The only way knowledge can be spread is by sharing with others</div></div>
        <div className="embla__slide flex justify-center items-center p-4 md:p-0 bg-gradient-to-tr from-[rgb(255,250,230)] to-white py-10 text-[1.5rem] md:text-[2.5rem]  font-semibold text-green-800 dancingScript"><div>You only have one life,so live it to the fullest</div></div>

      </div>
    </div>
  );
};

export default Quotes;
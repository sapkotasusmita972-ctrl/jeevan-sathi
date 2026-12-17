import { Heart } from 'lucide-react';
import { SUCCESS_STORIES } from '../../data/siteData';
import Card from '../ui/Card';

export default function SuccessStories() {
  return (
    <section className="py-16 lg:py-24 bg-blush-light/60 border-y border-blush">
      <div className="container-page">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
            Blessed Unions
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-charcoal mt-2">
            Real Success Stories
          </h2>
          <p className="text-sm sm:text-base text-charcoal-muted mt-3">
            Thousands of couples have found their lifelong companion through Jeevansathi.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {SUCCESS_STORIES.map((story) => (
            <Card key={story.id} hover className="overflow-hidden flex flex-col">
              <div className="relative h-56 overflow-hidden">
                <img
                  src={story.image}
                  alt={story.couple}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-white">
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-white">{story.couple}</h3>
                    <p className="text-xs text-white/80">
                      {story.location} • Married {story.marriedDate}
                    </p>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-burgundy/90 flex items-center justify-center">
                    <Heart className="w-4 h-4 fill-gold text-gold" />
                  </div>
                </div>
              </div>
              <div className="p-6 flex-1">
                <p className="text-sm text-charcoal-muted italic leading-relaxed">
                  “{story.quote}”
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

import { About } from "@/components/site/About";
import { Carousel } from "@/components/site/Carousel";
import { Featured } from "@/components/site/Featured";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { Help } from "@/components/site/Help";
import { Hero } from "@/components/site/Hero";
import { MediaCard } from "@/components/site/MediaCard";
import { Newsletter } from "@/components/site/Newsletter";
import { classes, materials } from "@/content/site";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">
        Przejdź do treści
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Help />
        <Featured />
        <About />
        <Carousel
          id={classes.id}
          size="giant"
          lightTitle={classes.titleLight}
          title={classes.title}
          footer={
            <p className="carousel__more">
              <a className="btn btn--dark" href={classes.more.href}>
                {classes.more.label}
              </a>
            </p>
          }
        >
          {classes.cards.map((card) => (
            <MediaCard key={card.title} {...card} />
          ))}
        </Carousel>
        <Carousel id={materials.id} size="x-large" lightTitle={materials.titleLight} title={materials.title}>
          {materials.cards.map((card) => (
            <MediaCard key={card.title} {...card} aspect="442 / 232" />
          ))}
        </Carousel>
      </main>
      <Newsletter />
      <Footer />
    </>
  );
}

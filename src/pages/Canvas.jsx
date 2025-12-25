import CanvasSlider from "../components/CanvasSlider";

// ANIMALS
import unicorn from "../assets/unicorn.webp";
import deer from "../assets/deer.webp";
import giraffe from "../assets/giraffe.webp";
import cat from "../assets/horse.webp";
import lion from "../assets/lion.webp";
import squril from "../assets/squrial.webp";

// BIRDS
import parrot from "../assets/parrot.webp";
import peacock from "../assets/peacock.webp";
import sparrow from "../assets/butterfly.webp";
import eagle from "../assets/eagle.webp";
import pen from "../assets/penquene.webp";

// CARTOON
import mickey from "../assets/micy.webp";
import dora from "../assets/motu.webp";
import tom from "../assets/tom.webp";
import scooby from "../assets/scooby.webp";
import supe from "../assets/super.webp";

const Canvas = () => {
  return (
    <>
      <CanvasSlider
        title="Animals Canvas Board"
        subtitle="Animals Canvas Art"
        images={[unicorn, deer, giraffe, cat,lion,squril]}
      />

      <CanvasSlider
        title="Birds Canvas Board"
        subtitle="Birds Canvas Art"
        images={[parrot, peacock, sparrow,eagle,pen]}
      />

      <CanvasSlider
        title="Cartoon Canvas Board"
        subtitle="Cartoon Canvas Art"
        images={[mickey, dora, tom,scooby,supe]}
      />
    </>
  );
};

export default Canvas;

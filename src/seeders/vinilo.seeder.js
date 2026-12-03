import dotenv from "dotenv";
dotenv.config();

import connectDB from "../config/db.js";
import Vinilo from "../models/Vinilo.js";

const vinilos = [
  {
    title: "Abbey Road",
    description:
      "Edición clásica en vinilo del álbum de The Beatles, con sonido cálido y arte de portada icónico.",
    genre: "Rock",
    year: 1969,
    price: 34.99,
    image: "https://coverartarchive.org/release-group/9162580e-5df4-32de-80cc-f45a8d8a9b1d/front-500",
    featured: true,
  },
  {
    title: "Thriller",
    description:
      "Uno de los discos pop más vendidos de la historia, ideal para coleccionistas y amantes del vinilo.",
    genre: "Pop",
    year: 1982,
    price: 29.99,
    image: "https://coverartarchive.org/release-group/f32fab67-77dd-3937-addc-9062e28e4c37/front-500",
    featured: true,
  },
  {
    title: "Kind of Blue",
    description:
      "Vinilo esencial de Miles Davis, reconocido por su sonido elegante y sus improvisaciones memorables.",
    genre: "Jazz",
    year: 1959,
    price: 32.5,
    image: "https://coverartarchive.org/release-group/8e8a594f-2175-38c7-a871-abb68ec363e7/front-500",
  },
  {
    title: "Back to Black",
    description:
      "Álbum de Amy Winehouse con influencias soul, jazz y R&B, perfecto para escuchar en tornamesa.",
    genre: "Soul",
    year: 2006,
    price: 27.99,
    image: "https://coverartarchive.org/release-group/6eac2e57-ee50-36f8-b0c4-c4c847a2c098/front-500",
    featured: true,
  },
  {
    title: "The Miseducation of Lauryn Hill",
    description:
      "Un vinilo fundamental que mezcla hip hop, soul y R&B con letras honestas y producción atemporal.",
    genre: "Hip hop",
    year: 1998,
    price: 31,
    image: "https://coverartarchive.org/release-group/8691d12c-abd8-385c-b1eb-d841190124f7/front-500",
  },
  {
    title: "Rumours",
    description:
      "Clásico de Fleetwood Mac con canciones inolvidables y una producción que brilla en formato vinilo.",
    genre: "Rock",
    year: 1977,
    price: 28.99,
    image: "https://coverartarchive.org/release-group/416bb5e5-c7d1-3977-8fd7-7c9daf6c2be6/front-500",
    featured: true,
  },
  {
    title: "Blue Train",
    description:
      "Grabación histórica de John Coltrane, una pieza imprescindible para cualquier colección de jazz.",
    genre: "Jazz",
    year: 1958,
    price: 35,
    image: "https://coverartarchive.org/release-group/12349ce8-2087-3d16-93da-70cd65621774/front-500",
  },
  {
    title: "Random Access Memories",
    description:
      "Producción moderna de Daft Punk con espíritu disco, bajos profundos y excelente presencia en vinilo.",
    genre: "Pop",
    year: 2013,
    price: 39.99,
    image: "https://coverartarchive.org/release-group/aa997ea0-2936-40bd-884d-3af8a0e064dc/front-500",
  },
  {
    title: "What's Going On",
    description:
      "Obra maestra de Marvin Gaye con sonido soul envolvente y mensaje social vigente.",
    genre: "Soul",
    year: 1971,
    price: 30.5,
    image: "https://coverartarchive.org/release-group/c1fa4d2c-ec62-37d5-b01d-6df7f8fd2c90/front-500",
  },
];

const seedVinilos = async () => {
  try {
    await connectDB();

    await Vinilo.deleteMany();
    await Vinilo.insertMany(vinilos);

    console.log("Vinilos cargados correctamente");
    process.exit(0);
  } catch (error) {
    console.log(error.message);
    process.exit(1);
  }
};

seedVinilos();

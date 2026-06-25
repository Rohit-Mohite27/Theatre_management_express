import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const cities = [
    { name: "Mumbai", state: "Maharashtra" },
    { name: "Pune", state: "Maharashtra" },
    { name: "Delhi", state: "Delhi" },
    { name: "Bangalore", state: "Karnataka" },
    { name: "Hyderabad", state: "Telangana" },
    { name: "Chennai", state: "Tamil Nadu" }
  ];

  for (const city of cities) {
    await prisma.city.upsert({
      where: {
        name_state_country: {
          name: city.name,
          state: city.state,
          country: "India"
        }
      },
      update: {},
      create: city
    });
  }

  const genres = [
    "Drama",
    "Comedy",
    "Thriller",
    "Action",
    "Family",
    "Romantic",
    "Adventure",
    "Sci-Fi",
    "Crime",
    "Horror",
    "Mystery",
    "Sports",
    "Animation",
    "Fantasy",
    "Historical",
    "Psychological",
    "Biography",
    "Classic",
    "Musical",
    "Period",
    "Political",
    "Social",
    "Suspense",
    "War"
  ];

  for (const name of genres) {
    await prisma.genre.upsert({
      where: { name },
      update: {},
      create: { name }
    });
  }

  const languages = [
    "English",
    "Hindi",
    "Marathi",
    "Malayalam",
    "Tamil",
    "Telugu",
    "Gujarati",
    "Korean",
    "Kannada",
    "Assamese",
    "Bengali",
    "Hebrew",
    "Odia"
  ];

  for (const name of languages) {
    await prisma.language.upsert({
      where: { name },
      update: {},
      create: { name }
    });
  }

  const formats = [
    "2D",
    "3D",
    "4DX",
    "4DX 3D",
    "MX4D 3D",
    "DOLBY CINEMA 2D",
    "3D SCREEN X",
    "EPIQ",
    "DOLBY CINEMA 3D",
    "ICE 3D",
    "2D SCREEN X",
    "IMAX 2D",
    "MX4D",
    "IMAX 3D",
    "HDR By Barco",
    "ICE"
  ];

  for (const name of formats) {
    await prisma.format.upsert({
      where: { name },
      update: {},
      create: { name }
    });
  }

  const screenTypes = ["STANDARD", "IMAX", "4DX", "DOLBY", "SCREEN X", "ICE"];

  for (const name of screenTypes) {
    await prisma.screentype.upsert({
      where: { name },
      update: {},
      create: { name }
    });
  }

  const seatTypes = [
    { name: "NORMAL", base_price: 260 },
    { name: "EXECUTIVE", base_price: 280 },
    { name: "PREMIUM", base_price: 300 },
    { name: "VIP", base_price: 600 },
    { name: "RECLINER", base_price: 700 }
  ];

  for (const seatType of seatTypes) {
    await prisma.seattype.upsert({
      where: { name: seatType.name },
      update: {},
      create: seatType
    });
  }

  const foodCategories = [
    "Popcorn",
    "Beverages",
    "Combos",
    "Snacks",
    "Desserts",
    "Fast Food"
  ];

  for (const name of foodCategories) {
    await prisma.foodcategory.upsert({
      where: { name },
      update: {},
      create: { name }
    });
  }

  console.log("Dropdown seed data inserted successfully");
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });
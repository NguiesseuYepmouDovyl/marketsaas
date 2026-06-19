import "dotenv/config";
import bcrypt from "bcryptjs";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

async function main() {
  const password = await bcrypt.hash("password123", 10);

  // Nettoyage
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.stockMovement.deleteMany();
  await prisma.product.deleteMany();
  await prisma.store.deleteMany();
  await prisma.user.deleteMany();

  const merchants = [
    {
      name: "Aïssa Ngono",
      email: "aissa@mokolo.cm",
      store: {
        name: "Chez Mama Aïssa",
        slug: "chez-mama-aissa",
        description:
          "Tissus pagne, vêtements et accessoires de qualité au marché Mokolo.",
        market: "Mokolo",
        city: "Yaoundé",
        phone: "+237 690 000 001",
      },
      products: [
        { name: "Pagne wax 6 yards", category: "Tissus", priceXaf: 12000, stock: 25 },
        { name: "Chemise homme", category: "Vêtements", priceXaf: 8000, stock: 12 },
        { name: "Sac à main cuir", category: "Accessoires", priceXaf: 15000, stock: 3 },
        { name: "Foulard assorti", category: "Accessoires", priceXaf: 3500, stock: 40 },
      ],
    },
    {
      name: "Jean Kamga",
      email: "jean@mboppi.cm",
      store: {
        name: "Électro Mboppi",
        slug: "electro-mboppi",
        description:
          "Téléphones, accessoires et petit électroménager au marché Mboppi, Douala.",
        market: "Mboppi",
        city: "Douala",
        phone: "+237 690 000 002",
      },
      products: [
        { name: "Chargeur rapide USB-C", category: "Accessoires", priceXaf: 4500, stock: 50 },
        { name: "Écouteurs Bluetooth", category: "Audio", priceXaf: 9000, stock: 8 },
        { name: "Power bank 10000mAh", category: "Accessoires", priceXaf: 11000, stock: 2 },
        { name: "Ventilateur rechargeable", category: "Électroménager", priceXaf: 18000, stock: 6 },
      ],
    },
  ];

  for (const m of merchants) {
    const user = await prisma.user.create({
      data: {
        name: m.name,
        email: m.email,
        passwordHash: password,
        store: {
          create: {
            name: m.store.name,
            slug: m.store.slug,
            description: m.store.description,
            market: m.store.market,
            city: m.store.city,
            phone: m.store.phone,
          },
        },
      },
      include: { store: true },
    });

    for (const p of m.products) {
      await prisma.product.create({
        data: {
          storeId: user.store!.id,
          name: p.name,
          category: p.category,
          priceXaf: p.priceXaf,
          stock: p.stock,
          stockMovements: {
            create: { delta: p.stock, reason: "INITIAL", note: "Stock initial" },
          },
        },
      });
    }
  }

  console.log("Seed terminé : 2 boutiques de démo créées.");
  console.log("Connexion démo : aissa@mokolo.cm / password123");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

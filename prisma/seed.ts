import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // Create default admin user
  const existingAdmin = await prisma.user.findUnique({
    where: { email: "admin@riseup.local" },
  });

  if (!existingAdmin) {
    const passwordHash = await bcrypt.hash("Admin123!", 12);
    const admin = await prisma.user.create({
      data: {
        email: "admin@riseup.local",
        passwordHash,
        name: "Riseup Admin",
        role: "ADMIN",
      },
    });
    console.log(`✅ Created admin user: ${admin.email}`);
  } else {
    console.log(`ℹ️  Admin user already exists: ${existingAdmin.email}`);
  }

  // Seed default app settings
  const settings = [
    { key: "app.currency", value: "CAD" },
    { key: "app.timezone", value: "America/Toronto" },
    { key: "app.defaultUtilityShareBasisPoints", value: 3000 },
  ];

  for (const setting of settings) {
    await prisma.appSetting.upsert({
      where: { key: setting.key },
      create: { key: setting.key, value: setting.value },
      update: { value: setting.value },
    });
  }
  console.log("✅ App settings seeded");

  console.log("✅ Seed complete");
}

main()
  .catch((e) => {
    console.error("❌ Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

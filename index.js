require("dotenv").config();
const { connectDatabase } = require("./src/config/database");
const { seedInitialData } = require("./src/seed/seedData");
const { createApp } = require("./src/app");

const PORT = process.env.PORT || 3000;

async function bootstrap() {
  try {
    await connectDatabase();
    await seedInitialData();

    const app = createApp();

    app.listen(PORT, () => {
      console.log(`Server listening on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server", error);
    process.exit(1);
  }
}

bootstrap();

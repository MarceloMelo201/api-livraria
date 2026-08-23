import "dotenv/config"
import app from "./src/app.js";
import connectDatabase from "./src/config/database.js";

const PORT = 3000;

async function startServer() {
    await connectDatabase();

    app.listen(PORT, () => {
        console.log(`Server running at http://localhost:${PORT}/`);
    });
}

startServer();
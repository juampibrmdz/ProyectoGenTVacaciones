const express = require("express");
const cors = require("cors");
const authRoutes = require("./routes/auth");
const solicitudesRoutes = require("./routes/solicitudes");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api", authRoutes);
app.use("/api", solicitudesRoutes);

const PORT = 4000;
app.listen(PORT, () => console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`));

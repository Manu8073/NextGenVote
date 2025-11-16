import dotenv from "dotenv";
import voterouter from "./routes/vote.route.js";
import express from "express";
import cors from "cors";
import addvoter from "./routes/addvoter.routes.js";
import authRoutes from "./routes/auth.routes.js";
import electionsRoutes from "./routes/elections.routes.js";
//import voterRoutes from "./routes/voters.routes.js";
import voterRoutes from "./routes/voter.routes.js";
import resultsRouter from "./routes/result.route.js";
import Profilerouter from "./routes/profile.route.js";
import contactRoute from "./routes/contact.route.js";
import forgotroute from "./routes/forgot.route.js";

dotenv.config();

const app = express();

app.use(express.json({ limit: "10mb" }));
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use((req, res, next) => {
  console.log("Incoming:", req.method, req.url);
  next();
});

app.use("/api/auth", authRoutes);
app.use("/api/elections", electionsRoutes);
app.use("/api/voter", voterRoutes);
app.use("/api/voter", addvoter);
app.use("/api/vote", voterouter);
app.use("/api", contactRoute);
app.use(resultsRouter);
app.use("/api/user", Profilerouter);
app.use("/api", forgotroute);

app.listen(process.env.PORT || 4000, () => {
  console.log(" Server running on http://localhost:4000");
});

import * as tf from "@tensorflow/tfjs";
import * as faceapi from "@vladmandic/face-api/dist/face-api.esm.js";
import { Canvas, Image, ImageData, loadImage } from "canvas";
import fs from "fs";
import { pool } from "../../db.js";

// 🧠 Monkey patch for face-api to work in Node
faceapi.env.monkeyPatch({ Canvas, Image, ImageData });

// ✅ Force pure CPU backend (no tfjs-node)
await tf.setBackend("cpu");
await tf.ready();

await faceapi.nets.ssdMobilenetv1.loadFromDisk("./models");
await faceapi.nets.faceLandmark68Net.loadFromDisk("./models");
await faceapi.nets.faceRecognitionNet.loadFromDisk("./models");

export const verifyFace = async (req, res) => {
  try {
    const { vid, image } = req.body;

    console.log("📸 verifyFace called with:", req.body); // Debug log

    // 💥 Guard against undefined/null values
    if (!vid) {
      console.error("❌ Missing voter ID (vid) from frontend");
      return res.status(400).json({
        message: "Voter ID (vid) is missing. Please verify voter first.",
      });
    }

    if (!image) {
      console.error("❌ Missing image data from frontend");
      return res.status(400).json({
        message: "Image is missing. Please capture a photo again.",
      });
    }

    // ✅ Fetch stored voter data from DB
    const [rows] = await pool.execute(
      "SELECT face_data FROM voters WHERE vid = ?",
      [vid]
    );

    if (rows.length === 0)
      return res.status(404).json({ message: "Voter not found" });

    const storedData = rows[0].face_data;
    if (!storedData)
      return res
        .status(400)
        .json({ message: "No stored face data for this voter." });

    // 🖼️ Save incoming image temporarily
    const base64Data = image.replace(/^data:image\/jpeg;base64,/, "");
    fs.writeFileSync("tempVerify.jpg", base64Data, "base64");

    // 🧠 Detect face from the new image
    const liveImg = await loadImage("tempVerify.jpg");
    const liveDet = await faceapi
      .detectSingleFace(liveImg)
      .withFaceLandmarks()
      .withFaceDescriptor();

    if (!liveDet)
      return res
        .status(400)
        .json({ message: "No face detected in live image." });

    // 🧩 Compare with stored face data
    const storedDesc = Float32Array.from(JSON.parse(storedData));
    const distance = faceapi.euclideanDistance(storedDesc, liveDet.descriptor);
    const match = distance < 0.5; // adjust threshold (0.4–0.6) for sensitivity

    console.log("🧠 Face match distance:", distance);

    if (match) {
      console.log(`✅ Face verified successfully for voter ${vid}`);
      return res.json({
        verified: true,
        message: "✅ Face verified successfully! You can vote now.",
      });
    } else {
      console.warn(`❌ Face mismatch for voter ${vid}. Distance: ${distance}`);
      return res.status(401).json({
        verified: false,
        message: "❌ Face not matched. Please try again.",
      });
    }
  } catch (err) {
    console.error("❌ Face verification error:", err);
    res.status(500).json({
      message: "Internal server error during face verification.",
      error: err.message,
    });
  }
};

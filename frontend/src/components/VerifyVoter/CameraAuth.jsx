import React, { useRef, useState, useEffect } from "react";
import * as faceapi from "face-api.js";
import * as tf from "@tensorflow/tfjs";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";
import "./CameraAuth.css";

function CameraAuth() {
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const [status, setStatus] = useState("");
  const location = useLocation();
  const navigate = useNavigate();
  const vid = location.state?.vid;
  const MODEL_URL = "/models";

  useEffect(() => {
    (async () => {
      await tf.setBackend("cpu");
      await tf.ready();
      await Promise.all([
        faceapi.nets.ssdMobilenetv1.loadFromUri(MODEL_URL),
        faceapi.nets.faceLandmark68Net.loadFromUri(MODEL_URL),
        faceapi.nets.faceRecognitionNet.loadFromUri(MODEL_URL),
      ]);
    })();

    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  const startCamera = async () => {
    try {
      setStatus("");

      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      streamRef.current = stream;
      videoRef.current.srcObject = stream;
      setStatus("Camera started. Please align your face.");
    } catch (err) {
      setStatus("Camera access denied.");
    }
  };

  const captureFace = async () => {
    if (!vid) return setStatus("Missing voter ID.");

    // Step 1: Show verifying
    setStatus("Verifying face...");

    // Small delay so UI updates before heavy face detection runs
    await new Promise((resolve) => setTimeout(resolve, 300));

    // Step 2: Detect
    const detection = await faceapi
      .detectSingleFace(videoRef.current)
      .withFaceLandmarks()
      .withFaceDescriptor();

    if (!detection) {
      setStatus("No face detected. Try again.");
      return;
    }

    // Step 3: Compare descriptor
    const liveDesc = Array.from(detection.descriptor);

    try {
      const res = await axios.get(
        `http://localhost:4000/api/voter/descriptor?vid=${vid}`
      );

      const dbDesc = res.data.descriptor;

      const dist = euclidean(liveDesc, dbDesc);
      const THRESHOLD = 0.45;

      if (dist < THRESHOLD) {
        setStatus(`Face verified ✓ (distance: ${dist.toFixed(4)})`);

        // Stop camera
        if (streamRef.current) {
          streamRef.current.getTracks().forEach((t) => t.stop());
        }

        // Navigate after short delay
        setTimeout(() => {
          navigate("/voting-booth", {
            state: { vid, election_id: location.state?.election_id },
          });
        }, 1000);
      } else {
        setStatus(`Face mismatch ✗ (distance: ${dist.toFixed(4)})`);
      }
    } catch (err) {
      setStatus("Error verifying face");
    }
  };

  function euclidean(a, b) {
    let sum = 0;
    for (let i = 0; i < a.length; i++) {
      const d = a[i] - b[i];
      sum += d * d;
    }
    return Math.sqrt(sum);
  }

  return (
    <div className="camera-container">
      <div className="camera-card">
        <h2 className="camera-title">Face Verification</h2>

        <video ref={videoRef} autoPlay muted className="camera-video" />

        <div className="camera-buttons">
          <button className="btn start" onClick={startCamera}>
            Start Camera
          </button>
          <button className="btn verify" onClick={captureFace}>
            Verify Face
          </button>
        </div>

        <p className="camera-status">{status}</p>
      </div>
    </div>
  );
}

export default CameraAuth;

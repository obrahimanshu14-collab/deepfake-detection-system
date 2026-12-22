# Optimized deployment branch notes

This patch is a conservative memory-footprint reduction, not a guarantee that the complete ML workload fits Render Free (512 MB).

## Changes
- Deferred imports for image/video/audio inference until those endpoints are called.
- Deferred rPPG and lip-sync module imports until video analysis reaches the auxiliary-signal stage.
- Limited PyTorch/BLAS thread pools to one thread by default.
- Switched to `opencv-python-headless` for server deployment (same `cv2` API, without GUI dependencies).
- Configured the Render blueprint to target `optimized-deployment`, use the Free instance, and run one Uvicorn worker.
- Kept the existing database schema initialization behavior to avoid breaking first-time database setup.

## Important limitations
- PyTorch, MediaPipe, librosa, video decoding, and the two model checkpoints can still exceed 512 MB during inference.
- The image and audio models are still cached independently; concurrent multimodal requests may increase memory use.
- The Free Render service sleeps when idle.
- Confirm the database is reachable and existing tables/data are intact before switching production traffic.
- No model weights or decision thresholds were changed. Accuracy must still be evaluated against the project's validation set after deployment.

## Required environment
Set `DATABASE_URL`, `CORS_ORIGINS`, `SECRET_KEY`, and any existing OAuth/Razorpay variables in Render. Set `CORS_ORIGINS` to the exact deployed Vercel origin(s), comma-separated.

## Smoke tests after deployment
1. `GET /healthz` returns 200.
2. `GET /readyz` returns 200 and database status `ok`.
3. Test login/register, prediction history, admin, payment test flow, developer API, and webcam WebSocket.
4. Test image, audio, and video inference separately while monitoring memory.
5. Test concurrent requests only after single-request tests pass.

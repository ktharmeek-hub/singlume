
FROM python:3.11-slim-bookworm

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    PIP_NO_CACHE_DIR=1 \
    DEBIAN_FRONTEND=noninteractive

WORKDIR /app/backend

# Install audio processing dependencies
RUN apt-get update && \
    apt-get install -y --no-install-recommends \
        build-essential \
        ffmpeg \
        libsndfile1 \
        libgomp1 && \
    rm -rf /var/lib/apt/lists/*

# CPU-only PyTorch and TorchAudio
RUN python -m pip install --upgrade pip && \
    python -m pip install \
        torch==2.11.0 \
        torchvision==0.26.0 \
        torchaudio==2.11.0 \
        --index-url https://download.pytorch.org/whl/cpu

# Install application requirements
COPY backend/requirements-cloud.txt ./

RUN python -m pip install -r requirements-cloud.txt

# Copy FastAPI application
COPY backend/ ./

# Copy ML feature extraction module
COPY ml/features.py /app/ml/features.py

EXPOSE 8080

CMD ["sh", "-c", "exec uvicorn main:app --host 0.0.0.0 --port ${PORT:-8080}"]

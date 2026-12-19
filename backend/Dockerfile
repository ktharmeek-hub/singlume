
FROM python:3.11-slim-bookworm

ENV PYTHONDONTWRITEBYTECODE=1
ENV PYTHONUNBUFFERED=1
ENV PIP_NO_CACHE_DIR=1

WORKDIR /app

# Audio processing system dependencies
RUN apt-get update && \
    apt-get install -y --no-install-recommends \
    ffmpeg \
    libsndfile1 \
    libgomp1 && \
    rm -rf /var/lib/apt/lists/*

# CPU-only PyTorch
RUN python -m pip install --upgrade pip && \
    python -m pip install \
    torch==2.14.1 \
    torchaudio==2.14.1 \
    --index-url https://download.pytorch.org/whl/cpu

# Application dependencies
COPY requirements-cloud.txt .

RUN python -m pip install \
    -r requirements-cloud.txt

# Copy backend source files
COPY . .

# Cloud Run default port
EXPOSE 8080

# Run FastAPI
CMD ["sh", "-c", "exec uvicorn main:app --host 0.0.0.0 --port ${PORT:-8080}"]

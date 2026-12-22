import { supabase } from './supabaseClient'
import { getApiErrorMessage } from '../utils/apiError'

const API_BASE = (
  import.meta.env.VITE_API_BASE_URL ||
  'http://127.0.0.1:8000'
).replace(/\/$/, '')


async function getAuthHeaders(): Promise<Record<string, string>> {
  const { data, error } = await supabase.auth.getSession()

  if (error || !data.session?.access_token) {
    throw new Error(
      'Your login session is unavailable. Please sign in again.'
    )
  }

  return {
    Authorization: `Bearer ${data.session.access_token}`,
  }
}

export interface UploadResponse {
  status: string;
  filename: string;
  duration_seconds: number;
  file_size_mb: number;
  message: string;
}

export async function uploadAudio(file: File): Promise<UploadResponse> {
  const formData = new FormData();
  formData.append("file", file);

  let response: Response;

  const authHeaders = await getAuthHeaders()

  try {
    response = await fetch(`${API_BASE}/upload`, {
      method: "POST",
      headers: authHeaders,
      body: formData,
    });
  } catch {
    throw new Error("Unable to upload your audio right now. Please try again.");
  }


if (!response.ok) {
  throw new Error(await getApiErrorMessage(response))
}

try {
  return (await response.json()) as UploadResponse
} catch {
  throw new Error(
    "We couldn't complete your upload. Please try again."
  )
}

}


export interface PitchPoint {
  time: number;
  pitch_hz: number | null;
}

export interface AnalysisResponse {
  filename: string;
  duration_seconds: number;
  file_size_mb: number;
  status: "success" | "no_pitch_detected";
  pitch_contour: PitchPoint[];
  median_pitch_hz: number | null;
  min_pitch_hz: number | null;
  max_pitch_hz: number | null;
}

export async function analyzeAudio(
  file: File
): Promise<AnalysisResponse> {
  const formData = new FormData();
  formData.append("file", file);

  let response: Response;

  const authHeaders = await getAuthHeaders()

  try {
    response = await fetch(`${API_BASE}/analyze`, {
      method: "POST",
      headers: authHeaders,
      body: formData,
    });
  } catch {
    throw new Error(
      "Unable to analyze your audio right now. Please try again."
    );
  }


if (!response.ok) {
  throw new Error(await getApiErrorMessage(response))
}

try {
  return (await response.json()) as AnalysisResponse
} catch {
  throw new Error(
    "We couldn't complete your analysis. Please try again."
  )
}

}

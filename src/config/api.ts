export const API_BASE_URL = 'https://droply-backend-xf3m.onrender.com';

export interface HealthResponse {
  message: string;
}

export async function getHealth(): Promise<HealthResponse> {
  try {
    const response = await fetch(API_BASE_URL);
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }
    const data: HealthResponse = await response.json();
    return data;
  } catch (error) {
    console.error('Error calling Droply backend:', error);
    throw error;
  }
}


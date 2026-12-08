import { cookies } from "next/headers";

async function getAuthHeaders(): Promise<HeadersInit> {
  const cookieStore = await cookies();
  const token = cookieStore.get("accessToken")?.value;

  if (!token) return {};

  return {
    Authorization: `Bearer ${token}`,
  };
}

export { getAuthHeaders };

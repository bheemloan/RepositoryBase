const JSON_HEADERS = {
  "Content-Type": "application/json",
};

async function postApi(path: string, body: unknown) {
  try {
    const response = await fetch(`/api/backend/${path}`, {
      method: "POST",
      headers: JSON_HEADERS,
      body: JSON.stringify(body),
      cache: "no-store",
    });

    const data = await response.json().catch(() => null);

    if (!response.ok) {
      throw new Error(data?.message || `API Error: ${response.status}`);
    }

    return data;
  } catch (error) {
    console.error(`${path} API Error:`, error);
    throw error;
  }
}

export async function sendOtp(phone: string) {
  return postApi("api/core/Otpsend", { phone });
}

export async function verifyOtp(phone: string, otp: string) {
  return postApi("api/core/Otpverify", { phone, otp });
}

export async function getUserData(phone: string) {
  return postApi("getuserdata", { phone });
}

export async function saveUserInfo(userData: Record<string, unknown>) {
  return postApi("userinfo", userData);
}

export async function lenderslist(phone: string) {
  return postApi("fetch/lenders/list", { phone });
}
export async function lenderslistSec(phone: string) {
  return postApi("fetch/lenders/list/lenderslistSec", { phone });
}

const BASE_URL = "https://repositorybackend-3dxh.onrender.com";

const JSON_HEADERS = {
  "Content-Type": "application/json",
};

export async function sendOtp(phone: string) {
  try {
    const response = await fetch(`${BASE_URL}/api/core/Otpsend`, {
      method: "POST",
      headers: JSON_HEADERS,
      body: JSON.stringify({ phone }),
    });

    const data = await response.json().catch(() => null);

    if (!response.ok) {
      throw new Error(data?.message || `Send OTP failed: ${response.status}`);
    }

    return data;
  } catch (error) {
    console.error("Send OTP API Error:", error);
    throw error;
  }
}

export async function verifyOtp(phone: string, otp: string) {
  try {
    const response = await fetch(`${BASE_URL}/api/core/Otpverify`, {
      method: "POST",
      headers: JSON_HEADERS,
      body: JSON.stringify({ phone, otp }),
    });

    const data = await response.json().catch(() => null);

    if (!response.ok) {
      throw new Error(
        data?.message || `OTP verification failed: ${response.status}`,
      );
    }

    return data;
  } catch (error) {
    console.error("Verify OTP API Error:", error);
    throw error;
  }
}

export async function getUserData(phone: string) {
  try {
    const response = await fetch(`${BASE_URL}/getuserdata`, {
      method: "POST",
      headers: JSON_HEADERS,
      body: JSON.stringify({ phone }),
    });

    const data = await response.json().catch(() => null);

    if (!response.ok) {
      throw new Error(
        data?.message || `Get user data failed: ${response.status}`,
      );
    }

    return data;
  } catch (error) {
    console.error("Get User Data API Error:", error);
    throw error;
  }
}

export async function saveUserInfo(userData: Record<string, unknown>) {
  try {
    const response = await fetch(`${BASE_URL}/userinfo`, {
      method: "POST",
      headers: JSON_HEADERS,
      body: JSON.stringify(userData),
    });

    const data = await response.json().catch(() => null);

    if (!response.ok) {
      throw new Error(
        data?.message || `Save user info failed: ${response.status}`,
      );
    }

    return data;
  } catch (error) {
    console.error("Save User Info API Error:", error);
    throw error;
  }
}
export async function lenderslist(phone: string) {
  try {
    const response = await fetch(`${BASE_URL}/fetch/lenders/list`, {
      method: "POST",
      headers: JSON_HEADERS,
      body: JSON.stringify({ phone }),
    });

    const data = await response.json().catch(() => null);

    if (!response.ok) {
      throw new Error(
        data?.message || `LenderList API Error: ${response.status}`,
      );
    }

    return data;
  } catch (error) {
    console.error("LenderList API Error:", error);
    throw error;
  }
}

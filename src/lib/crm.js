export const ENRICHR_CRM_URL =
  "https://glitz.apps.enrichr.co/public/companies/0714749d-e8b6-45cf-989b-b402c34eb574/leads-all";

const INDIAN_MOBILE_REGEX = /^[6-9]\d{9}$/;

/**
 * Extracts a valid 10-digit Indian mobile number (starting with 6-9) or returns "".
 */
export function extractValidIndianMobile(value) {
  const digits = value ? String(value).replace(/\D/g, "").trim() : "";
  const last10 = digits.length >= 10 ? digits.slice(-10) : digits;
  return INDIAN_MOBILE_REGEX.test(last10) ? last10 : "";
}

/**
 * Checks whether a 10-digit phone number already exists as a KBR Prime lead in `kbr-enquiries`.
 */
export async function isDuplicateKbrPhone(supabaseClient, phoneValue) {
  const last10 = extractValidIndianMobile(phoneValue);
  if (!last10 || !supabaseClient) return false;

  try {
    const { data, error } = await supabaseClient
      .from("kbr-enquiries")
      .select("phone, bhk")
      .ilike("phone", `%${last10}`)
      .limit(10);

    if (error || !Array.isArray(data) || data.length === 0) {
      return false;
    }

    return data.some((row) => {
      const dbLast10 = extractValidIndianMobile(row?.phone);
      const bhkText = String(row?.bhk || "").trim().toLowerCase();
      // Ignore rows tagged with `Project:` from non-KBR forms sharing the table
      return dbLast10 === last10 && !bhkText.startsWith("project:");
    });
  } catch (err) {
    console.warn("KBR duplicate phone check failed:", err);
    return false;
  }
}

/**
 * Formats a timestamp in Asia/Kolkata (IST) as "DD MMM YYYY, hh:mm AM/PM".
 */
export function formatLeadSubmissionDate(dateInput = new Date()) {
  const date = new Date(dateInput);
  if (Number.isNaN(date.getTime())) return "";

  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).formatToParts(date);

  const map = {};
  for (const part of parts) {
    if (part.type !== "literal") map[part.type] = part.value;
  }

  return `${map.day} ${map.month} ${map.year}, ${map.hour}:${map.minute} ${String(
    map.dayPeriod || ""
  ).toUpperCase()}`;
}

/**
 * Builds a normalized Enrichr CRM payload, returning null if mobile is invalid.
 */
export function buildEnrichrLeadPayload({
  name = "",
  mobile = "",
  phone = "",
  comment = "",
  project = "Vinra Prime",
  source = "Website",
  sub_source = "KBR Prime Form",
  submitted_at = null,
  includeSubmittedAt = false,
} = {}) {
  const valid10 = extractValidIndianMobile(mobile || phone);
  if (!valid10) return null;

  const crmMobile = `+91${valid10}`;
  const payload = {
    name: String(name || "Website Visitor").trim(),
    mobile: crmMobile,
    phone: crmMobile,
    comment: comment ? String(comment).trim() : "",
    project: project || "Vinra Prime",
    source: source || "Website",
    sub_source: sub_source || "KBR Prime Form",
  };

  if (includeSubmittedAt) {
    payload.submitted_at = formatLeadSubmissionDate(submitted_at || new Date());
  }

  return payload;
}

/**
 * Sends a KBR Prime lead to Enrichr CRM via the Next.js API route with direct fallback.
 */
export async function sendKbrLeadToEnrichrCrm({
  name = "",
  mobile = "",
  phone = "",
  comment = "",
  project = "Vinra Prime",
  source = "Website",
  sub_source = "KBR Prime Form",
  async_crm = true,
} = {}) {
  const payload = buildEnrichrLeadPayload({
    name,
    mobile,
    phone,
    comment,
    project,
    source,
    sub_source,
  });

  if (!payload) {
    return {
      success: false,
      error: "Invalid 10-digit mobile number.",
    };
  }

  try {
    const apiResponse = await fetch("/api/crm/lead", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ ...payload, async_crm }),
      keepalive: true,
    });

    if (apiResponse.ok) {
      const resData = await apiResponse.json().catch(() => ({}));
      if (resData?.success) {
        return { success: true, data: resData.data };
      }
      if (resData?.error) {
        console.warn("CRM API route returned error, trying direct fallback:", resData.error);
      }
    }
  } catch (routeErr) {
    console.warn("CRM API route failed, trying direct fallback:", routeErr);
  }

  try {
    const directPayload = {
      ...payload,
      submitted_at: formatLeadSubmissionDate(new Date()),
    };
    const response = await fetch(ENRICHR_CRM_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(directPayload),
      keepalive: true,
    });

    const data = await response.json().catch(() => ({}));
    const isSuccess = response.ok && data?.message !== "Failed" && !data?.errors;

    return {
      success: isSuccess,
      data,
      error: isSuccess ? null : data?.errors || data?.message || `HTTP ${response.status}`,
    };
  } catch (error) {
    console.error("Enrichr CRM direct fallback error:", error);
    return { success: false, error: error.message };
  }
}

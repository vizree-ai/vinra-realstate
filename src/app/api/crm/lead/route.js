import { NextResponse, after } from "next/server";
import { ENRICHR_CRM_URL, buildEnrichrLeadPayload } from "@/lib/crm";

export const maxDuration = 30;

async function postToEnrichrWithRetry(payload, maxAttempts = 3) {
  let response;
  let data = {};

  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    try {
      response = await fetch(ENRICHR_CRM_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });
      data = await response.json().catch(() => ({}));
      if (response.ok && response.status < 500) {
        return { response, data };
      }
    } catch (fetchErr) {
      if (attempt === maxAttempts - 1) throw fetchErr;
    }

    if (attempt < maxAttempts - 1) {
      await new Promise((resolve) => setTimeout(resolve, 600 * (attempt + 1)));
    }
  }

  return { response, data };
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { async_crm = false } = body;

    const payload = buildEnrichrLeadPayload({
      ...body,
      project: body?.project || "Vinra Prime",
      includeSubmittedAt: true,
    });

    if (!payload) {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid mobile number. Must be 10 digits starting with 6–9.",
        },
        { status: 400 }
      );
    }

    if (async_crm) {
      after(async () => {
        try {
          const { response, data } = await postToEnrichrWithRetry(payload, 3);
          console.log(
            "Enrichr CRM Vinra Prime sync:",
            payload.mobile,
            "-> Response:",
            response?.status,
            data
          );
        } catch (bgErr) {
          console.error("Enrichr CRM Vinra Prime background sync error:", payload.mobile, bgErr);
        }
      });

      return NextResponse.json({
        success: true,
        queued: true,
        status: 202,
        data: { message: "Queued for CRM sync" },
        error: null,
      });
    }

    const { response, data } = await postToEnrichrWithRetry(payload, 2);
    const isCrmSuccess = response.ok && data?.message !== "Failed" && !data?.errors;
    const crmError =
      data?.errors || (data?.message === "Failed" ? "CRM rejected submission" : null);

    return NextResponse.json({
      success: isCrmSuccess,
      status: response.status,
      data,
      error: crmError,
    });
  } catch (error) {
    console.error("Enrichr CRM Server Route Error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

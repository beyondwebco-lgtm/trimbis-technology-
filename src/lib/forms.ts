export type SubmissionResult =
  | { status: "success"; message: string }
  | { status: "unconfigured"; message: string }
  | { status: "error"; message: string };

interface SubmitOptions {
  endpoint: string;
  routingTarget: string;
  formType: string;
  fields: Record<string, string | string[] | boolean | undefined>;
  file?: File | null;
  fileFieldName?: string;
  turnstileToken?: string;
  successMessage: string;
}

/**
 * Unified static-site submission helper.
 * Never simulates success when no live serverless/form endpoint is configured.
 */
export async function submitExternalForm({
  endpoint,
  routingTarget,
  formType,
  fields,
  file,
  fileFieldName = "attachment",
  turnstileToken,
  successMessage,
}: SubmitOptions): Promise<SubmissionResult> {
  if (!endpoint) {
    return {
      status: "unconfigured",
      message: `No live submission endpoint is currently configured for ${formType}. Your request has not been transmitted automatically. Please contact ${routingTarget} directly or configure the corresponding endpoint environment variable before launch.`,
    };
  }

  try {
    let response: Response;

    if (file) {
      const formData = new FormData();
      formData.append("formType", formType);
      formData.append("routingTarget", routingTarget);
      if (turnstileToken) {
        formData.append("cf-turnstile-response", turnstileToken);
      }
      for (const [key, value] of Object.entries(fields)) {
        if (value === undefined) continue;
        if (Array.isArray(value)) {
          formData.append(key, value.join(", "));
        } else {
          formData.append(key, String(value));
        }
      }
      formData.append(fileFieldName, file, file.name);

      response = await fetch(endpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: formData,
      });
    } else {
      response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          formType,
          routingTarget,
          ...(turnstileToken ? { "cf-turnstile-response": turnstileToken } : {}),
          ...fields,
        }),
      });
    }

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    return { status: "success", message: successMessage };
  } catch {
    return {
      status: "error",
      message: `We could not transmit your submission right now. Please try again shortly or reach out directly to ${routingTarget}.`,
    };
  }
}

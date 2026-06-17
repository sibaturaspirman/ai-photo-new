"use client";

import { useState } from "react";

const defaultPayload = {
  name: "Riza",
  waNumber: "082186458158",
  socialMediaChannel: "instagram",
  socialMediaAccount: "rizamasta",
  result:
    "https://v3b.fal.media/files/b/0a9d8f0c/bvWgY6TN6lkHddbniCpqD_kHcH6SQL.png",
};

type SubmitResponse = {
  status?: number;
  data?: unknown;
  error?: string;
  message?: string;
};

export default function TestSubmitPage() {
  const [payload, setPayload] = useState(defaultPayload);
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<SubmitResponse | null>(null);

  async function handleSubmit() {
    setLoading(true);
    setResponse(null);

    try {
      const res = await fetch("/api/submissions/submit", {
        method: "POST",
        headers: {
          "content-type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = (await res.json()) as SubmitResponse;
      setResponse(data);
    } catch (error) {
      setResponse({
        error: "Request failed",
        message: error instanceof Error ? error.message : "Unknown error",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="mx-auto flex min-h-full w-full max-w-2xl flex-col gap-6 p-8">
      <div>
        <h1 className="text-2xl font-semibold">Test Submit</h1>
        <p className="mt-2 text-sm text-zinc-600">
          POST ke{" "}
          <code className="rounded bg-zinc-100 px-1.5 py-0.5">
            https://grvty.id/v1/submissions/submit
          </code>
        </p>
      </div>

      <div className="flex flex-col gap-4 rounded-xl border border-zinc-200 p-4">
        <label className="flex flex-col gap-1 text-sm">
          <span className="font-medium">Name</span>
          <input
            className="rounded-lg border border-zinc-300 px-3 py-2"
            value={payload.name}
            onChange={(e) =>
              setPayload((prev) => ({ ...prev, name: e.target.value }))
            }
          />
        </label>

        <label className="flex flex-col gap-1 text-sm">
          <span className="font-medium">WA Number</span>
          <input
            className="rounded-lg border border-zinc-300 px-3 py-2"
            value={payload.waNumber}
            onChange={(e) =>
              setPayload((prev) => ({ ...prev, waNumber: e.target.value }))
            }
          />
        </label>

        <label className="flex flex-col gap-1 text-sm">
          <span className="font-medium">Social Media Channel</span>
          <input
            className="rounded-lg border border-zinc-300 px-3 py-2"
            value={payload.socialMediaChannel}
            onChange={(e) =>
              setPayload((prev) => ({
                ...prev,
                socialMediaChannel: e.target.value,
              }))
            }
          />
        </label>

        <label className="flex flex-col gap-1 text-sm">
          <span className="font-medium">Social Media Account</span>
          <input
            className="rounded-lg border border-zinc-300 px-3 py-2"
            value={payload.socialMediaAccount}
            onChange={(e) =>
              setPayload((prev) => ({
                ...prev,
                socialMediaAccount: e.target.value,
              }))
            }
          />
        </label>

        <label className="flex flex-col gap-1 text-sm">
          <span className="font-medium">Result URL</span>
          <input
            className="rounded-lg border border-zinc-300 px-3 py-2"
            value={payload.result}
            onChange={(e) =>
              setPayload((prev) => ({ ...prev, result: e.target.value }))
            }
          />
        </label>
      </div>

      <button
        type="button"
        onClick={handleSubmit}
        disabled={loading}
        className="rounded-lg bg-black px-4 py-2.5 text-sm font-medium text-white disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? "Submitting..." : "Submit"}
      </button>

      {response && (
        <pre className="overflow-x-auto rounded-xl border border-zinc-200 bg-zinc-50 p-4 text-sm">
          {JSON.stringify(response, null, 2)}
        </pre>
      )}
    </main>
  );
}

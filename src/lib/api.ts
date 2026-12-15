export type Mail = {
  name: string;
  email: string;
  message: string;
};

/**
 * The email service is a separate backend. Set NEXT_PUBLIC_API_URL to its URL
 * (it replaces REACT_APP_PRODUCTION_URL from the Create React App version).
 */
const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5005";

export async function sendMail(mail: Mail): Promise<void> {
  const res = await fetch(new URL("/send-email", API_URL), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(mail),
  });

  if (!res.ok) {
    const data = (await res.json().catch(() => null)) as { error?: string } | null;
    throw new Error(data?.error ?? "Failed sending email");
  }
}

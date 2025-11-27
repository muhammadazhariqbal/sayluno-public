export const scheduleExtact = async (text: string) => {
  try {
    const res = await fetch("http://localhost:8787/extract-values", {
      method: "POST",
      body: JSON.stringify({ text, now: new Date().toISOString() }),
      headers: {
        "Content-Type": "application/json",
        Accept: "*/*",
      },
    });

    if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);

    const result = await res.json();
    return result;
  } catch (e) {
    console.error("Schedule extract error:", e);
    throw e;
  }
};

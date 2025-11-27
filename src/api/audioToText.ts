export const handleAudioToText = async (uri: string) => {
  try {
    //@notes: Convert local file to Blob
    const audioBlob = await fetch(uri).then((res) => res.blob());

    const options = {
      method: "POST",
      body: audioBlob,
      headers: {
        "Content-Type": "application/json",
        Accept: "*/*",
      },
    };
    const res = await fetch("http://localhost:8787/audio-to-text", options);
    const result = await res.json();
    return result;
  } catch (e) {
    console.error("Audio upload error:", e);
    throw e;
  }
};

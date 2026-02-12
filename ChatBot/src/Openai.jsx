export async function sendMsgToGemini(message) {
  try {
    const res = await fetch("http://localhost:5000/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message }),
    });

    if (!res.ok) {
      throw new Error("Server error");
    }

    const data = await res.json();
    return data.reply;
  } catch (error) {
    console.error("Error:", error);
    return "Something went wrong.";
  }
}
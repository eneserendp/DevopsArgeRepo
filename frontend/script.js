const loadButton = document.getElementById("loadButton");
const result = document.getElementById("result");

async function getBackendUrl() {
  const response = await fetch("/.env");

  if (!response.ok) {
    throw new Error(".env dosyasi okunamadi.");
  }

  const envText = await response.text();
  const line = envText
    .split("\n")
    .map((item) => item.trim())
    .find((item) => item.startsWith("BACKEND_URL="));

  if (!line) {
    throw new Error("BACKEND_URL bulunamadi.");
  }

  return line.replace("BACKEND_URL=", "").trim();
}

async function loadMessage() {
  result.textContent = "Yukleniyor...";

  try {
    const backendUrl = await getBackendUrl();
    const response = await fetch(`${backendUrl}/message`);

    if (!response.ok) {
      throw new Error(`Istek basarisiz: ${response.status}`);
    }

    const data = await response.json();
    result.textContent = JSON.stringify(data, null, 2);
  } catch (error) {
    result.textContent = JSON.stringify(
      {
        message: "Veri su anda alinamadi.",
        detail: error.message,
      },
      null,
      2
    );
  }
}

loadButton.addEventListener("click", loadMessage);


export async function onRequest() {

  const api =
    "https://api.open-meteo.com/v1/forecast" +
    "?latitude=51.75" +
    "&longitude=19.32" +
    "&current=temperature_2m,relative_humidity_2m," +
    "apparent_temperature,precipitation,weather_code," +
    "cloud_cover,pressure_msl,wind_speed_10m" +
    "&hourly=temperature_2m,precipitation_probability,weather_code" +
    "&timezone=Europe%2FWarsaw&forecast_days=2";

  try {

    const response = await fetch(api, {
      headers: {
        "Accept": "application/json"
      }
    });

    if (!response.ok) {
      throw new Error("Open-Meteo HTTP " + response.status);
    }

    const data = await response.json();

    return new Response(JSON.stringify(data), {
      status: 200,
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": "no-store"
      }
    });

  } catch (error) {

    return new Response(
      JSON.stringify({
        error: String(error.message || error)
      }),
      {
        status: 502,
        headers: {
          "Content-Type": "application/json; charset=utf-8",
          "Cache-Control": "no-store"
        }
      }
    );

  }
}

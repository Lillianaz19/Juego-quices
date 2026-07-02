const apiKey = document.getElementById("apiKeycontainer_txt").value;
/*
async function comunicacionConIA(prompt){ 
    // Llama a la función y esperamos la respuesta
    const respuesta = await enviarPregunta(apiKey, prompt);

    // agrega las preguntas a la pantalla
    //pantallaTextos.innerText = respuesta;

}*/


// Llama a Gemini
async function enviarPregunta(prompt) {
  try {
    // Para llamar al modelo de gemini, en este caso 'gemini-2.5-flash' 
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;
console.log("Cargando......");
    // Hace la petición de internet (Fetch)
    const respuesta = await fetch(url, {
      method: "POST", //envia datos al servidor
      headers: { //le dice al servidor de Google que tipo de material le va a enviar
        "Content-Type": "application/json"
      },
      // Da el formato requerido al mensaje
      body: JSON.stringify({
        contents: [
          { 
            parts: [{ text: prompt }] 
          }
        ]
      })
    });

    //Convierte lo que devuelve Google en un objeto de JS que podamos leer
    const datos = await respuesta.json();
    console.log("cargando...");
    // Si devuelve un error (por ejemplo, API key inválida)
    if (datos.error) {
      return `Error de Google: ${datos.error.message}`;
    }

    //Extraemos el texto limpio de la respuesta
    const textoLimpio = datos.candidates[0].content.parts[0].text;
    //return datos;
    return textoLimpio;

  } catch (error) {
    console.error("Error en la conexión:", error);
    return "No se pudo conectar con la IA. Revisa tu internet o la API Key.";
  }
}

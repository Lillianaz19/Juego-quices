const amoutQuestionsTxt = document.getElementById("requirement_useText_numberq").value;
const btnRequirement_txt = document.getElementById("requirement_btn_txt");
const requirement_txt_dificultyMenu = document.getElementById("requirement_txt_dificultyMenu").value;

btnRequirement_txt.addEventListener("click", async () => { 
    var prompt = `Voy a darte un texto, quiero que lo leas, analices y me devuelvas ` + amoutQuestionsTxt + 
    ` preguntas basadas en ese texto, cada una con su respectiva respuesta y además con otras 3 respuestas erróneas relacionadas. 
    Las cuatro respuestas por pregunta deben venir en orden aleatorio, de manera que no pueda predecirse cuál 
    es la respuesta por el orden. Respecto al formato, para las preguntas que vengan enumeradas con el formato: 
    "|(numero de pregunta(solo el numero))|. Pregunta", las respuestas no deben estar enumeradas, solo que cada 
    respuesta erronea debe tener estos simbolos "||" antes y después, la respuesta correcta debe traer "|°|" antes 
    "||" despues. Que las preguntas tengan un nivel de dificultad: ` + requirement_txt_dificultyMenu + `Devuelveme
    solo lo que pedi. Texto a evaluar: `;
    
    //se llama aqui para que obtenga el texto solo cuando se presiona el boton
    const texto = document.getElementById("useTxt_txtArea").value; 
    prompt = prompt  + texto;

    const respuesta = await enviarPregunta(prompt); 
    console.log(respuesta);

})

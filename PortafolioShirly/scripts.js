emailjs.init("K6pP-VMPPeVcqKZ58");

const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", function(e){

  e.preventDefault();

  const params = {

    name: document.getElementById("nombre").value,

    email: document.getElementById("email").value,

    message: document.getElementById("mensaje").value,

    title: "Colaboración"

  };

  emailjs.send(
    "service_51waj0o",
    "template_ldla54i",
    params
  )
  .then(() => {

    alert("Mensaje enviado correctamente");

    formulario.reset();

  })
  .catch((error) => {

    alert("Error al enviar");

    console.log(error);

  });

});
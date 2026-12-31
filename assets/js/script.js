
(() => {
  'use strict';
  const forms = document.querySelectorAll('.needs-validation');
  Array.from(forms).forEach(form => {
    form.addEventListener('submit', event => {
      event.preventDefault();

      let nome = document.getElementById('nome').value;
      let email = document.getElementById('email').value;
      let tele = document.getElementById('tele').value;
      let assunto = document.getElementById('assunto').value;
      let motivo = document.querySelector('input[name="motivo"]:checked');
      let msg = document.getElementById('msg').value;

      let validos = validar(nome, email, tele, assunto, motivo, msg);

      form.classList.add('was-validated');

      if (!form.checkValidity() || !validos) {
          event.stopPropagation();
          return;
      }

      Swal.fire({
          position: "center",
          icon: "success",
          title: "Mensagem enviada com sucesso",
          width: "400px",
          customClass: {
              title: "titulo"
          },
          showConfirmButton: false,
          timer: 2000
      }).then(() => {
          form.reset();
          form.classList.remove('was-validated');
      });
    }, false);

  });

})();

function validar(nome, email, tele, assunto, motivo, msg) {
  let campoNome = document.getElementById('nome');
  let erroNome = document.getElementById('erro-nome');
  let nomeCompleto = nome.trim().split(/\s+/).filter(Boolean);

  // Validação do nome
  if (nome.trim() === '') {
    campoNome.setCustomValidity('Informe seu nome');
    erroNome.textContent = 'Informe seu nome';
    return false;
  } else if (nomeCompleto.length < 2) {
    campoNome.setCustomValidity('Nome incompleto');
    erroNome.textContent = 'Nome incompleto';
    return false;
  } else {
    campoNome.setCustomValidity('');
    erroNome.textContent = '';
  }

  let campoEmail = document.getElementById('email');
  let erroEmail = document.getElementById('erro-email');
  let regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if(email.trim() === ''){
    campoEmail.setCustomValidity('Informe seu e-mail');
    erroEmail.textContent = 'Informe seu e-mail';
    return false;
  }else if(!regex.test(email)){
    campoEmail.setCustomValidity('E-mail invalido');
    erroEmail.textContent = 'E-mail invalido';
    return false;
  }else{
    campoEmail.setCustomValidity('');
    erroEmail.textContent = '';
  }

  let campoTele = document.getElementById('tele');
  let erroTele = document.getElementById('erro-tele');

  if(tele.trim() === ''){
    campoTele.setCustomValidity('Informe seu telefone');
    erroTele.textContent = 'Informe seu telefone';
    return false;
  }else{
    campoTele.setCustomValidity('');
    erroTele.textContent = '';
  }


  let campoAssunto = document.getElementById('assunto');
  let erroAssunto = document.getElementById('erro-assunto');

  if(assunto === ''){ 
    campoAssunto.setCustomValidity('Selecione uma opção');
    erroAssunto.textContent = 'Selecione uma opção';
    return false;
  }else{
    campoAssunto.setCustomValidity('');
    erroAssunto.textContent = '';
  }

  let campoMotivo = document.querySelector('input[name="motivo"]');
  let erroMotivo = document.getElementById('erro-motivo');

  if (motivo === null) {
      campoMotivo.setCustomValidity('Selecione um motivo');
      campoMotivo.classList.add('is-invalid');
      erroMotivo.textContent = 'Selecione um motivo';
      return false;
  } else {
      campoMotivo.setCustomValidity('');
      campoMotivo.classList.remove('is-invalid');
      erroMotivo.textContent = '';
  }

  let campoMsg = document.getElementById('msg');
  let erroMsg = document.getElementById('erro-msg');

  if(msg === ''){
    campoMsg.setCustomValidity('Informe sua mensagem');
    erroMsg.textContent = 'Informe sua mensagem';
    return false;
  }else{
    campoMsg.setCustomValidity('');
    erroMsg.textContent = '';
  }

  return true;
}

// Máscara do telefone
$(document).ready(function () {
  $('#tele').mask('(00) 00000-0000');
});
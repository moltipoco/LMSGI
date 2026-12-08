const resultat = document.getElementById('resultat');

const disableSubmitButton = () => {
    document.getElementById("btn-registre").disabled = true;
}
const enableSubmitButton = () => {
    document.getElementById("btn-registre").disabled = false;
}
const throwError= (errorText, spanError) => {
    spanError.innerHTML = errorText;
    spanError.style.display = "inline-block";
    throw errorText;
}
const validateNameInput = () => {
    const spanError = document.querySelector('#nomUsuari ~ .error');
    text = document.getElementById("nomUsuari").value;
    if (text === null || text.trim().length === 0) {
        throwError("Usuario no puede ser nulo", spanError);
    }
    if (text.match(/[\s]+/gi)) {
        throwError("El usuario no puede contener espacios", spanError);
    }
    text = text.trim();
    if (text.length < 5) {
        throwError("Usuario debe tener mínimo 5 caracteres", spanError);
    }
    if (text.match(/[^a-z^0-9]+/gi)) {
        throwError("Usuario solo puede contener letras y números", spanError);
    }
    spanError.style.display = 'none';
}
const validateEmailInput = () => {
    const spanError = document.querySelector('#emailUsuari ~ .error');
    text = document.getElementById("emailUsuari").value;
    if ((text == null) || (text.trim().length === 0)) {
        throwError("Email no puede ser nulo", spanError);
    }
    if (text.match(/[\s]+/gi)) {
        throwError("El email no puede contener espacios", spanError);
    }
    text = text.trim();
    atposition = text.indexOf("@");
    if (atposition === -1) {
        throwError("Email debecontener al menos una @",spanError);
    } else {
        if (text.indexOf(".",atposition) === -1) {
            throwError("Email debecontener al menos un .",spanError);
        }
    }
    //usar regex básica para comprobar el email
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regexEmail.test(text)) {
        throwError("Email no es un válido",spanError);
    }

    spanError.style.display = "none";
}
const validatePasswordInput = (HTMLElement, inputName ) => {
    const spanError = document.querySelector('#'+HTMLElement.id+' ~ .error');
    text = HTMLElement.value;
    if ((text == null) || (text.trim().length === 0)) throwError(inputName + ": No puede ser nula", spanError);
    if (text.match(/[\s]+/gi)) {
        throwError("La contraseña no puede contener espacios", spanError);
    }
    text = text.trim();
    if (text.length < 8) {
        throwError(inputName + ": Debe tener como mínimo 8 caracteres", spanError);
    }
    spanError.style.display = "none";
}
const validatePasswordAreEqual= (HTMLElement2, HTMLElement1)  => {
    const spanError = document.querySelector('#'+HTMLElement1.id+' ~ .error');
    if (!(HTMLElement1.value === HTMLElement2.value)) {
        throwError( "Las contraseñas no coinciden",spanError);
    }

    spanError.style.display = 'none';
}
const validatePostalCodeInput = (e) => {
    const spanError = document.querySelector('#codiPostal ~ .error');
    text = document.getElementById("codiPostal").value;
    if ((text == null) || (text.trim().length === 0)) throwError("Código postal no puede ser nulo", spanError);
    if (text.match(/[\s]+/gi)) {
        throwError("El código postal no puede contener espacios", spanError);
    }
    text = text.trim();
    const regexPostalCode = /^[0-9]{5,5}$/;
    if (!regexPostalCode.test(text)) {
        throwError("Código postal deben ser exactamente 5 dígitos",spanError);
    }

    spanError.style.display = 'none';
}
const validateLanguageInput = (e) => {
    const spanError = document.querySelector('#idioma ~ .error');
    text = document.getElementById("idioma").value;
    if (text.length === 0) {
        throwError("Debe seleccionar un idioma válido",spanError);
    }

    spanError.style.display = 'none';
}
const onValidateInputs = (e) => {
    try {
        e.preventDefault();
        e.stopPropagation();
        resultat.innerHTML='';
        disableSubmitButton();
        validateNameInput();
        validateEmailInput();
        const pw1 = document.getElementById('pw1');
        const pw2 = document.getElementById('pw2');
        validatePasswordInput( pw1,"Contraseña");
        validatePasswordInput( pw2,"Repetición contraseña");
        validatePasswordAreEqual(pw1,pw2);
        validatePostalCodeInput();
        validateLanguageInput();

        resultat.innerHTML='Todo correcto!';
        resultat.style.color = "black";
    } catch (e) {
        resultat.style.color = "red";
        resultat.innerHTML = "Error: " + e;
    } finally {
        enableSubmitButton();
    }
}
const onExecute= ()=> {
    document.getElementById('form').addEventListener('submit', onValidateInputs);
    document.getElementById('nomUsuari').addEventListener('change', onValidateInputs);
    document.getElementById('emailUsuari').addEventListener('change', onValidateInputs);
    document.getElementById('pw1').addEventListener('change', onValidateInputs);
    document.getElementById('pw2').addEventListener('change', onValidateInputs);
    document.getElementById('codiPostal').addEventListener('change', onValidateInputs);
    document.getElementById('idioma').addEventListener('change', onValidateInputs);
}

document.addEventListener('DOMContentLoaded',onExecute);
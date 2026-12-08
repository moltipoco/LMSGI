# Exercici 3 – Formulari i validació en JavaScript (4 punts)
Afegeix al final de la plantilla el formulari següent i implementa-ne la validació **completament
amb JavaScript**:
~~~html
        <form id="form-registre" novalidate onsubmit="return validateForm();">
            <input type="text"
                   id="nomUsuari"
                   placeholder="Nom d'usuari*" />
            <input type="email" id="emailUsuari" placeholder="Correu electrònic*" />
            <input type="password" id="pw1"
                   placeholder="Contrasenya*" />
            <input type="password" id="pw2"
                   placeholder="Repeteix contrasenya*" />
            <input type="text"
                   id="codiPostal" placeholder="Codi Postal*" />
            <select id="idioma">
                <option value="">-- Selecciona idioma* --</option>
                <option>Català</option>
                <option>Castellà</option>
                <option>Anglès</option>
                <option>Francès</option>
            </select>
            <button type="submit" id="btn-registre">Registrar</button>
        </form>
        <div id="resultat"></div>
~~~
**Validacions a implementar**

|**Camp**|**Regla**|
|--|--|
|Nom d'usuari|Obligatori · mínim 5 caràcters · només lletres i números (sense espais)|
|Correu electrònic|Obligatori · format vàlid (ha de contenir @ i .)|
|Contrasenya|Obligatori · mínim 8 caràcters|
|Repeteix|Ha de coincidir exactament amb la contrasenya contrasenya|
|Codi Postal|Obligatori · exactament 5 dígits numèrics|
|Idioma|S'ha de seleccionar una opció vàlida|

**Comportament esperat**
- Mostra un <span class="error"> **sota cada camp** amb el missatge d'error corresponent.
- El botó "Registrar" ha d'estar **desactivat** (disabled) fins que tots els camps siguin vàlids.
- Si l'usuari envia el formulari amb errors, bloqueja l'enviament (preventDefault) i mostra
un missatge al \<div id="resultat">.

# Solución
- [index.html](./index.html)
- [js/script.js](./js/script.js)
- [style.css](./css/styles.css)
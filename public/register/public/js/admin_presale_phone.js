/**
 * Created by DESIGNSOFT on 27/08/20.
 */

var input = document.querySelector("#company_phone"),
    errorMsg = document.querySelector("#error-msg"),
    validMsg = document.querySelector("#valid-msg");

var input_main_phone = document.querySelector("#user_phone"),
    errorMsg_main_phone = document.querySelector("#error-msg-main-phone"),
    validMsg_main_phone  = document.querySelector("#valid-msg-main-phone");

var input_second_phone = document.querySelector("#whatsapp"),
    errorMsg_second_phone = document.querySelector("#error-msg-second-phone"),
    validMsg_second_phone  = document.querySelector("#valid-msg-second-phone");


var errorMap = ["Número invalido", "Código de país no válido", "Demasiado corto", "Demasiado largo", "Número invalido"];

var iti ;
var iti_main_phone ;
var iti_second_phone ;

$(document).ready(function (){

    // initialise plugin
    iti = window.intlTelInput(input, {
        dropdownContainer: document.body,

        initialCountry: country_code_company,
        separateDialCode: true,
        utilsScript:utilsScriptCompany
    });
    //iti.setNumber($('#cell_phone').val());


    iti_second_phone = window.intlTelInput(input_second_phone, {
        dropdownContainer: document.body,
        initialCountry: country_code_company,
        separateDialCode: true,
        utilsScript:utilsScriptCompany
    });
    //iti_second_phone.setNumber($('#second_phone').val());

    iti_main_phone = window.intlTelInput(input_main_phone, {
        dropdownContainer: document.body,
        initialCountry: country_code_company,
        separateDialCode: true,
        utilsScript:utilsScriptCompany
    });
    //iti_main_phone.setNumber($('#main_phone').val());
});
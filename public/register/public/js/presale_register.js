jQuery(document).ready(function() {
    // Evita submits nativos (Enter) y validación del navegador.
    $('form').on('submit', function(e) {
        e.preventDefault();
        return false;
    });

    $.ajaxSetup({
        headers: {
            'X-CSRF-TOKEN': $('meta[name="csrf-token"]').attr('content')
        }
    });
    myUbicacion();
    autoSelectTimezone();
    var navListItems = $('ul.setup-panel li a'),
        allWells = $('.setup-content');
    allWells.hide();
    navListItems.click(function(e) {
        e.preventDefault();
        var $target = $($(this).attr('href')),
            $item = $(this).closest('li');
        if (!$item.hasClass('disabled')) {
            navListItems.closest('li').removeClass('active');
            $item.addClass('active');
            allWells.hide();
            $target.show();
        }
    });
    $('ul.setup-panel li.active a').trigger('click');
    $('#activate-step-2').on('click', function(e) {
        if (validate_company_info()) {
            $('ul.setup-panel li').removeClass('div-active');
            $('ul.setup-panel li:eq(1)').removeClass('disabled');
            $('ul.setup-panel li:eq(1)').addClass('div-active');
            $('ul.setup-panel li a[href="#step-2"]').trigger('click');
        }
    })
    $('#activate-step-3').on('click', function(e) {
        if (validate_company_location()) {
            $('ul.setup-panel li').removeClass('div-active');
            $('ul.setup-panel li:eq(2)').removeClass('disabled');
            $('ul.setup-panel li:eq(2)').addClass('div-active');
            $('ul.setup-panel li a[href="#step-3"]').trigger('click');
        }
    })
    $('#activate-step-4').on('click', function(e) {
        if (validate_user_info(true)) {
            generateAuthomaticCode();
            validate_token();
        }
    })

    initUserStepUi();
    initCompanyStepUi();
});

function isBlank(value) {
    return (value === null || value === undefined || String(value).trim().length === 0);
}

function setFieldMessage($field, message) {
    if (!$field || !$field.length) return;
    var $group = $field.closest('.form-group');
    if (!$group.length) return;
    var $msg = $group.find('.field-error').first();
    if (!$msg.length) return;
    $msg.text(message || '');
}

function validate_terms_acceptance() {
    var $field = $('#accept_terms');
    if (!$field.length) return true;

    var valid = $field.is(':checked');
    setFieldMessage($field, valid ? '' : 'Debe aceptar los términos y condiciones');
    return valid;
}

function normalizeIdentificationType(value) {
    var v = (value === null || value === undefined) ? '' : String(value);
    if (v === '__id_alias' || v === '__other_alias') return '1';
    return v;
}

function sanitizeDigits(value) {
    return (value === null || value === undefined) ? '' : String(value).replace(/\D+/g, '');
}

function enforceDigitsOnly($field) {
    if (!$field || !$field.length) return;
    var current = ($field.val() || '').toString();
    var sanitized = sanitizeDigits(current);
    if (current !== sanitized) {
        $field.val(sanitized);
    }
}

function isDigitsOnly(value) {
    return /^[0-9]+$/.test(String(value || '').trim());
}

function validateCompanyField($field) {
    if (!$field || !$field.length) return true;
    var id = $field.attr('id');
    var value = ($field.val() || '').toString();
    var trimmed = value.trim();

    var valid = true;
    var message = '';

    if (id === 'identification_type') {
        valid = !isBlank(trimmed);
        if (!valid) message = 'Campo requerido';
    } else {
        if (isBlank(trimmed)) {
            valid = false;
            message = 'Campo requerido';
        }
        if (valid && id === 'company_email') {
            valid = validateEmail(trimmed);
            if (!valid) message = 'Correo inválido';
        }
        if (valid && (id === 'identification' || id === 'company_phone')) {
            valid = isDigitsOnly(trimmed);
            if (!valid) message = 'Solo números';
        }
    }

    $field.toggleClass('error', !valid);
    $field.toggleClass('valid', valid);
    setFieldMessage($field, valid ? '' : message);
    return valid;
}

function validateUserField($field) {
    if (!$field || !$field.length) return true;
    var id = $field.attr('id');
    var value = ($field.val() || '').toString();
    var trimmed = value.trim();

    var valid = true;
    var message = '';

    if (isBlank(trimmed)) {
        valid = false;
        message = 'Campo requerido';
    }

    if (valid && id === 'user_email') {
        valid = validateEmail(trimmed);
        if (!valid) message = 'Correo inválido';
    }

    if (valid && id === 'password') {
        valid = trimmed.length >= 6;
        if (!valid) message = 'Mínimo 6 caracteres';
    }

    if (valid && (id === 'user_identification' || id === 'user_phone' || id === 'whatsapp')) {
        valid = isDigitsOnly(trimmed);
        if (!valid) message = 'Solo números';
    }

    $field.toggleClass('error', !valid);
    $field.toggleClass('valid', valid);
    setFieldMessage($field, valid ? '' : message);
    return valid;
}

function initCompanyStepUi() {
    var termsDirty = false;

    var companySelectors = [
        '#company_name',
        '#short_name',
        '#company_email',
        '#identification_type',
        '#identification',
        '#company_phone',
        '#address'
    ].join(',');

    $(companySelectors).on('blur change', function() {
        // Validación suave por campo (no bloquea nada, solo muestra estado)
        validateCompanyField($(this));
    });

    // Campos numéricos: solo dígitos.
    $('#identification, #company_phone').on('input', function() {
        enforceDigitsOnly($(this));
    });

    // Términos: NO mostrar error instantáneo al desmarcar.
    // Solo validamos cuando el usuario hace click/tap fuera (o al perder foco) o al intentar continuar.
    $('#accept_terms').on('change', function() {
        var $field = $(this);
        if ($field.is(':checked')) {
            termsDirty = false;
            setFieldMessage($field, '');
        } else {
            termsDirty = true;
        }
    });

    $('#accept_terms').on('blur', function() {
        if (!termsDirty) return;
        validate_terms_acceptance();
        termsDirty = false;
    });

    $(document).on('mousedown.terms touchstart.terms', function(e) {
        if (!termsDirty) return;
        // Si el usuario interactúa fuera del bloque de términos, ahí sí mostramos el error.
        if ($(e.target).closest('.form-group-terms').length) return;
        validate_terms_acceptance();
        termsDirty = false;
    });
}

function initUserStepUi() {
    var userSelectors = [
        '#user_name',
        '#user_identification_type',
        '#user_identification',
        '#user_email',
        '#user_phone',
        '#password',
        '#whatsapp'
    ].join(',');

    $(userSelectors).on('blur', function() {
        validateUserField($(this));
    });

    // Campos numéricos: solo dígitos.
    $('#user_identification, #user_phone, #whatsapp').on('input', function() {
        enforceDigitsOnly($(this));
    });

    $('#user_identification_type').on('change', function() {
        validateUserField($(this));
    });

    // Evita que el botón tome foco (y dispare blur/validación) al hacer click.
    $(document).on('mousedown', '.toggle-password', function(e) {
        e.preventDefault();
    });

    // Toggle "ojito".
    $(document).on('click', '.toggle-password', function() {
        var $btn = $(this);
        var $input = $('#password');
        if (!$input.length) return;

        var isPassword = $input.attr('type') === 'password';
        $input.attr('type', isPassword ? 'text' : 'password');
        $btn.attr('aria-pressed', isPassword ? 'true' : 'false');

        var $icon = $btn.find('i');
        if ($icon.length) {
            $icon.toggleClass('fa-eye', !isPassword);
            $icon.toggleClass('fa-eye-slash', isPassword);
        }
    });
}

function myUbicacion() {
    navigator.geolocation.getCurrentPosition(showPosition);
}

function autoSelectTimezone() {
    try {
        const browserTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
        if (browserTimezone) {
            const timezoneOption = $(`#time_zone_id option[data-name="${browserTimezone}"]`);
            if (timezoneOption.length) {
                $('#time_zone_id').val(timezoneOption.val());
                $('#time_zone_id').trigger('chosen:updated');
            }
        }
    } catch (e) {
        console.error("No se pudo detectar la zona horaria:", e);
    }
}

function getProductSlug() {
    var slug = 'ta_alpha';
    switch (parseInt($('#company_type_id').val())) {
        case 1:
        case 3:
            slug = 'ta_alpha';
            break;
        case 4:
            slug = 'pos_res';
            break;
        default:
            slug = 'ta_alpha';
            break;
    }
    return slug;
}

function getPlanList() {
    $.ajax({
        url: 'Controller/RegisterController.php',
        type: 'POST',
        data: {
            app_id: getProductSlug(),
            country_id: $('#country_id option:selected').attr('code_iso'),
            option: 'get_plan_list'
        },
        async: true
    }).done(function(models) {});
}

function setPlanId(id) {
    $('.btn-plan').removeClass('btn-plan-active');
    $('.btn-plan-' + id).addClass('btn-plan-active');
    $('#plan_id').val(id);
}

function showPosition(position) {
    var latitude = position.coords.latitude;
    var longitude = position.coords.longitude;
    $.ajax({
        url: 'Controller/RegisterController.php',
        type: 'POST',
        data: {
            longitude: longitude,
            latitude: latitude,
            option: 'get_country_presale'
        },
        async: false
    }).done(function(models) {
        var countryName = 'Costa Rica';
        try {
            models = JSON.parse(models);
            countryName = models.countryName;
        } catch (e) {}
        var id = $('#country_id option:contains(' + countryName + ')').val();
        $("#country_id").val(id);
        $('#country_id').trigger('chosen:updated');
        showCurrencyDefault();
        getPlanList();
    });
}

function showCurrencyDefault() {
    var currency = $('#country_id option:selected').attr('currency_symbol');
    var currency_id = $('#currency_id option:contains(' + currency + ')').val();
    $("#currency_id").val(currency_id);
    $('#currency_id').trigger('chosen:updated');
}

function validate_user_info(showAlerts) {
    // Valida los campos del paso Usuario (usa mensajes inline).
    var fields = [
        $('#user_name'),
        $('#user_identification_type'),
        $('#user_identification'),
        $('#user_email'),
        $('#user_phone'),
        $('#password'),
        $('#whatsapp')
    ];

    var allValid = true;
    for (var i = 0; i < fields.length; i++) {
        if (!validateUserField(fields[i])) {
            allValid = false;
        }
    }
    var termsValid = validate_terms_acceptance();
    return allValid && termsValid;
}

function validate_company_location() {
    var state = true;
    if (state && isNaN(parseInt($('#country_id').val()))) {
        swal({
            title: "¡Seleccione un país!",
            text: "¡Selecccione el país donde esta tu empresa!",
        })
        state = false;
    }
    if (state && isNaN(parseInt($('#currency_id').val()))) {
        swal({
            title: "¡Seleccione una moneda!",
            text: "¡Selecccione la moneda base a utilizar!",
        })
        state = false;
    }
    if (state && isNaN(parseInt($('#time_zone_id').val()))) {
        swal({
            title: "¡Seleccione una zona horaria!",
            text: "¡Selecccione la zona horaria de tu país!",
        })
        state = false;
    }
    return state;
}

function validate_company_info() {
    var fields = [
        $('#company_name'),
        $('#short_name'),
        $('#company_email'),
        $('#identification_type'),
        $('#identification'),
        $('#company_phone'),
        $('#address')
    ];

    var allValid = true;
    for (var i = 0; i < fields.length; i++) {
        if (!validateCompanyField(fields[i])) {
            allValid = false;
        }
    }
    var termsValid = validate_terms_acceptance();
    return allValid && termsValid;
}

function validateEmail(email) {
    const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(String(email).toLowerCase());
}

function send_information() {
    // Nota: no mutamos el value de los inputs (mantener solo dígitos). Formateamos al enviar.
    var companyPhoneDigits = sanitizeDigits($('#company_phone').val());
    var userPhoneDigits = sanitizeDigits($('#user_phone').val());
    var whatsappDigits = sanitizeDigits($('#whatsapp').val());

    var companyPhoneFormatted = companyPhoneDigits;
    var userPhoneFormatted = userPhoneDigits;
    var whatsappFormatted = whatsappDigits;

    if (companyPhoneDigits) {
        companyPhoneFormatted = $('#company_phone_content .iti__selected-flag').text() + ' ' + companyPhoneDigits;
    }
    if (whatsappDigits) {
        whatsappFormatted = $('#user_whatsapp_phone_content .iti__selected-flag').text() + ' ' + whatsappDigits;
    }
    if (userPhoneDigits) {
        userPhoneFormatted = $('#user_phone_content .iti__selected-flag').text() + ' ' + userPhoneDigits;
    }

    var data = {
        _token: $("#_token").val(),
        company_name: $('#company_name').val(),
        short_name: $('#short_name').val(),
        company_email: $('#company_email').val(),
        identification_type: normalizeIdentificationType($('#identification_type').val()),
        ced_juridical: sanitizeDigits($('#identification').val()),
        company_phone: companyPhoneFormatted,
        address: $('#address').val(),
        printer_type: $('input[name="printer_type"]:checked').val(),
        user_name: $('#user_name').val(),
        user_identification_type: normalizeIdentificationType($('#user_identification_type').val()),
        identification: sanitizeDigits($('#user_identification').val()),
        user_email: $('#user_email').val(),
        user_phone: userPhoneFormatted,
        password: $('#password').val(),
        whatsapp: whatsappFormatted,
        exchange_rate: 1,
        iva: 13,
        gender: 1,
        company_type_id: $('#company_type_id').val(),
        country_id: $('#country_id').val(),
        currency_id: $('#currency_id').val(),
        time_zone_id: $('#time_zone_id').val(),
        presale_token: $('#user_presale_token').val(),
        product_id: $('#product_designsoft_id').val(),
        plan: $('#plan_id').val()
    }
    $.ajax({
        url: 'Controller/RegisterController.php',
        type: 'POST',
        data: {
            data: data,
            option: 'send_presale'
        },
        async: false
    }).done(function(models) {});
    clear_form();
    swal({
        title: "¡Solicitud enviada con éxito!",
        text: "Te enviamos un correo de confirmación. Revisa tu bandeja de entrada, Spam o Correo no deseado.",
        icon: "success",
        showCancelButton: false,
        confirmButtonColor: '#1f8ac0',
        confirmButtonText: 'Continuar'
    }).then(function(willDelete) {
        window.location.assign("https://posmovi.com/gracias/")
    });
}
$('#company_name').change(function() {
    if ($('#short_name').val().trim().length == 0) $('#short_name').val($('#company_name').val())
})

function clear_form() {
    $('#company_name').val('');
    $('#short_name').val('');
    $('#company_email').val('');
    $('#identification').val('');
    $('#company_phone').val('');
    $('#address').val('');
    $('#user_name').val('');
    $('#user_identification').val('');
    $('#user_email').val('');
    $('#user_phone').val('');
    $('#password').val('');
    $('#whatsapp').val('');
    $('#company_type_id').val('');
    $('#user_presale_token').val('');
}

function send_registration_confirmation_email() {
    var userPhoneDigits = sanitizeDigits($('#user_phone').val());
    var whatsappDigits = sanitizeDigits($('#whatsapp').val());
    var userPhoneFormatted = userPhoneDigits;
    var whatsappFormatted = whatsappDigits;

    if (whatsappDigits) {
        whatsappFormatted = $('#user_whatsapp_phone_content .iti__selected-flag').text() + ' ' + whatsappDigits;
    }
    if (userPhoneDigits) {
        userPhoneFormatted = $('#user_phone_content .iti__selected-flag').text() + ' ' + userPhoneDigits;
    }

    $.ajax({
        url: 'Controller/RegisterController.php',
        type: 'POST',
        data: {
            option: 'send_registration_confirmation_email',
            data: {
                company_name: $('#company_name').val(),
                company_email: $('#company_email').val(),
                user_name: $('#user_name').val(),
                user_email: $('#user_email').val(),
                user_phone: userPhoneFormatted,
                whatsapp: whatsappFormatted
            }
        },
        async: false
    }).done(function(models) {});
}

function validate_token() {
    swal({
        title: "¡Ingrese el token emitido por el vendedor!",
        icon: "info",
        content: {
            element: "input",
            attributes: {
                placeholder: "Ingrese el token para continuar",
                type: "text"
            }
        }
    }).then(function(text) {
        if (text && text.trim().length != 0) {
            $('#user_presale_token').val(text.trim());
            $.ajax({
                url: 'Controller/RegisterController.php',
                type: 'POST',
                data: {
                    token: text.trim(),
                    option: 'validate_token'
                },
                async: false
            }).done(function(models) {
                if (models > 0) {
                    send_registration_confirmation_email();
                    return send_information();
                } else {
                    swal({
                        title: "¡Token invalido!",
                        text: "¡Verifique el token emitido por el vendedor para continuar!",
                        icon: "warning",
                        showCancelButton: false,
                        confirmButtonColor: '#DD6B55',
                        confirmButtonText: 'Continuar'
                    });
                }
            });
        }
    });
}

function generateAuthomaticCode() {
    var amount_payment = parseFloat($('#amount_payment').val());
    var whatsapp_phone = $('#user_whatsapp_phone_content .iti__selected-flag').text() + ' ' + $('#whatsapp').val();
    $.ajax({
        url: 'Controller/RegisterController.php',
        type: 'POST',
        data: {
            whatsapp_phone: whatsapp_phone,
            option: 'generate_user_token',
            amount_payment: amount_payment
        },
        async: true
    }).done(function(models) {});
}

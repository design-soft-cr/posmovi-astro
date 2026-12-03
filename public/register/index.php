<?php
require_once("Controller/RegisterController.php");
include('constant.php');
$RegisterController = new RegisterController();
$product_id = Constante::PRODUCT_ID;
if (isset($_GET['product_id'])) {
    $product_id = $_GET['product_id'];
}
$data = $RegisterController->get_data($product_id);
$company_type_id = Constante::COMPANY_TYPE_ID;
$scheme = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') ? 'https' : 'http';
$basePath = str_replace('\\', '/', rtrim(dirname($_SERVER['SCRIPT_NAME']), '/\\'));
if ($basePath === '/') {
    $basePath = '';
}
$siteBaseUrl = $scheme . '://' . $_SERVER['HTTP_HOST'] . $basePath;
$url = $scheme . '://' . $_SERVER['HTTP_HOST'] . $_SERVER['REQUEST_URI'];
$posmoviLogoPath = 'public/images/posmovi_bg.png';
$posmoviThumbnailUrl = $siteBaseUrl . '/public/images/Thumnail-Posmovi.png';
$default_data = $data['default_data'];
$parameter = null;
if (isset($_GET['data']) && $_GET['data'] !== '') {
    $parameter = json_decode(base64_decode($_GET['data']));
}
//  if(!isset($parameter->montoDolar) || !is_numeric($parameter->montoDolar)){
//      header('Location: '.'https://posmovi.com/');
//  }
?>
<!doctype html>
<html lang="en">

<head>
    <meta charset="utf-8">
    <meta http-equiv="x-ua-compatible" content="ie=edge">
    <title>Registro de Licencia Posmovi | Sistema Punto de Venta para Negocios y Comercios</title>
    <meta name="title" content="Registro de Licencia Posmovi | Sistema Punto de Venta para Negocios y Comercios">
    <meta name="description" content="Registro de licencia Posmovi: sistema punto de venta todo-en-uno para tiendas, comercios y negocios. Facturación electrónica 4.4, inventario, control de cajas, tienda online, RRHH integrado. Multiplataforma Android, iOS y Web.">
    <meta name="keywords" content="registro posmovi, activar licencia posmovi, sistema punto de venta, pos negocios, software punto de venta, pos comercios, facturación electrónica 4.4, inventario negocios, control de cajas, pos tiendas, sistema retail, punto de venta multiplataforma">
    <meta name="author" content="DesignSoft CR">
    <meta name="robots" content="index,follow,max-snippet:-1,max-image-preview:large,max-video-preview:-1">
    <link rel="canonical" href="https://posmovi.com/register/">
    <link rel="alternate" href="https://posmovi.com/register/" hreflang="es-cr">
    <meta property="og:type" content="website">
    <meta property="og:url" content="https://posmovi.com/register/">
    <meta property="og:title" content="Registro de Licencia Posmovi | Sistema Punto de Venta para Negocios">
    <meta property="og:description" content="Registro Posmovi: sistema POS completo con facturación electrónica 4.4, inventario, control de cajas, tienda online y RRHH. Multiplataforma para todo tipo de negocios y comercios.">
    <meta property="og:image" content="<?php echo $posmoviThumbnailUrl; ?>">
    <meta property="og:image:width" content="1672">
    <meta property="og:image:height" content="941">
    <meta property="og:site_name" content="Posmovi">
    <meta property="og:locale" content="es_CR">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:url" content="https://posmovi.com/register/">
    <meta name="twitter:title" content="Registro de Licencia Posmovi | Sistema Punto de Venta para Negocios">
    <meta name="twitter:description" content="Registro Posmovi: POS completo con facturación 4.4, inventario, control de cajas y tienda online. Sistema multiplataforma para negocios.">
    <meta name="twitter:image" content="<?php echo $posmoviThumbnailUrl; ?>">
    <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no">
    <script type="application/ld+json">
        {
            "@context": "https://schema.org",
            "@type": "WebPage",
            "name": "Registro de Licencia Posmovi",
            "description": "Página de registro y activación de licencia para Posmovi - Sistema punto de venta completo para negocios",
            "url": "https://posmovi.com/register/",
            "inLanguage": "es-CR",
            "mainEntity": {
                "@type": "SoftwareApplication",
                "name": "Posmovi",
                "applicationCategory": "BusinessApplication",
                "operatingSystem": "Android, iOS, Windows, Web",
                "description": "Sistema punto de venta todo-en-uno para tiendas, comercios y negocios con gestión completa",
                "featureList": [
                    "Facturación electrónica 4.4",
                    "Control de inventario",
                    "Gestión de cajas múltiples",
                    "Tienda online integrada",
                    "Módulo de RRHH y planillas",
                    "Control de asistencia",
                    "Sistema multiplataforma",
                    "Gestión de clientes",
                    "Reportes y estadísticas",
                    "Control de vendedores",
                    "Código de barras"
                ],
                "provider": {
                    "@type": "Organization",
                    "name": "DesignSoft CR",
                    "url": "https://posmovi.com/"
                }
            }
        }
    </script>
    <link rel="icon" href="<?php echo $posmoviLogoPath; ?>" type="image/png">
    <link rel="apple-touch-icon" href="<?php echo $posmoviLogoPath; ?>">
    <link rel="stylesheet" href="<?php echo ('public/css/bootstrap.min.css') ?> " />
    <link rel="stylesheet" href="<?php echo ('public/css/font-awesome.min.css') ?>" />
    <link rel="stylesheet" href="<?php echo ('public/plugins/intlTelInput/css/intlTelInput.css') ?>" />
    <link rel="stylesheet" href="<?php echo ('public/plugins/chosen/chosen.css') ?>" />
    <link rel="stylesheet" href="<?php echo ('public/css/styles.css') ?>" />
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css" />
    <!-- Smartsupp Live Chat script -->
    <script type="text/javascript" defer>
        var _smartsupp = _smartsupp || {};
        _smartsupp.key = 'a24d6b90e42ed13f2d23373c250a68ee43480e92';
        window.smartsupp || (function(d) {
            var s, c, o = smartsupp = function() {
                o._.push(arguments)
            };
            o._ = [];
            s = d.getElementsByTagName('script')[0];
            c = d.createElement('script');
            c.type = 'text/javascript';
            c.charset = 'utf-8';
            c.async = true;
            c.src = 'https://www.smartsuppchat.com/loader.js?';
            s.parentNode.insertBefore(c, s);
        })(document);
    </script>
    <!-- global tag, en todas las páginas -->
    <script async src="https://www.googletagmanager.com/gtag/js?id=G-EERJ9SCSTB"></script>
    <script>
        window.dataLayer = window.dataLayer || [];

        function gtag() {
            dataLayer.push(arguments);
        }
        gtag('js', new Date());

        gtag('config', 'G-EERJ9SCSTB'); // GA4
        gtag('config', 'AW-17761846942'); // Google Ads
    </script>

    <!-- SOLO conversión si viene con paid=1 -->
    <script>
        const params = new URLSearchParams(window.location.search);
        if (params.get('paid') === '1') {
            gtag('event', 'conversion', {
                'send_to': 'AW-17761846942/C6UHCPXw2cobEJ6NwZVC',
                'transaction_id': ''
            });
        }
    </script>
    <style>
        .info-success {
            position: absolute;
            right: 0;
            z-index: 10;
            margin-top: 10px;
            margin-right: 10px;
            color: green;
        }

        .info-error {
            position: absolute;
            right: 0;
            z-index: 10;
            margin-top: 10px;
            margin-right: 10px;
            color: red;
        }

        .btn-next {
            background-color: #00A65A;
            border-color: #007942;
        }

        .disabled {
            background: #f0f0f0;
        }

        .div-active {
            background: #d7d7d7;
            ;
        }

        .btn-next:hover {
            background-color: #068048;
            border-color: #007942;
        }

        .no-padding {
            padding: 0 !important;
            ;
        }

        .no-margin {
            margin: 0 !important;
            ;
        }

        .input-group-addon {
            margin-top: 0px;
            margin-right: 4px;
            font-size: 25px;
        }

        .iti--allow-dropdown {
            width: 100% !important;
        }

        .main-btn.main-btn-2:hover {
            background-color: <?php echo $data['color_aplication'] ?> !important;
            border-color: <?php echo $data['color_aplication'] ?> !important;
            color: #fff;
        }

        .feature-item .icon {
            background: <?php echo $data['color_aplication'] ?> !important;
        }

        .section-title span {
            color: <?php echo $data['color_aplication'] ?> !important;
            font-size: 20px;
        }

        .back-to-top {
            background-color: <?php echo $data['color_aplication'] ?> !important;
        }

        .video-area .video-item .video-content a {
            background: <?php echo $data['color_aplication'] ?> !important;
            color: #fff;
        }

        .header-nav {
            /*background: { {$data['color_aplication'] ?> !important;*/
            background: #000 !important;
        }

        .phone_number_format {
            padding-left: 95px !important;
        }

        .semi-circulo {
            width: 100%;
            height: auto;
            border: 2px solid<?php echo $data['color_aplication'] ?>;
            background: <?php echo $data['color_aplication'] ?>;
            -moz-border-radius: 12px 100px 0 0;
            -webkit-border-radius: 0px 100px 0 0;
            border-radius: 0px 0px 200px 200px;
            padding-bottom: 100px;
            padding-top: 150px;
        }

        .btn-plan-active {
            color: #fff;
            background-color: #007bff;
            border-color: #007bff;
        }
    </style>
</head>

<body>
    <header id="posmovi-header" class="posmovi-header">
        <nav class="posmovi-nav-container">
            <div class="posmovi-nav-left">
                <button id="posmovi-hamburger-btn" class="posmovi-hamburger-btn" aria-label="Abrir menú">
                    <span class="hamburger-bar"></span>
                    <span class="hamburger-bar"></span>
                    <span class="hamburger-bar"></span>
                </button>
                <a href="#home" class="posmovi-logo-link page-scroll">
                    <img src="<?php echo $posmoviLogoPath; ?>" alt="POSMOVI Logo" class="posmovi-logo">
                    <span class="posmovi-logo-text">POSMOVI</span>
                </a>
            </div>
            <div class="posmovi-menu-container">
            </div>
            <div class="posmovi-nav-actions">
                <a href="https://wa.me/50670243401?text=Hola%2C%20vengo%20desde%20Posmovi%20y%20quiero%20ayuda%20con%20el%20registro%20de%20mi%20licencia%20para%20el%20sistema"
                    target="_blank" rel="noopener noreferrer"
                    class="posmovi-contact-btn">
                    <i class="fab fa-whatsapp"></i> <span>Contactar</span>
                </a>
            </div>
        </nav>
    </header>
    <div class="posmovi-mobile-menu" id="posmovi-mobile-menu">
        <ul class="posmovi-mobile-menu-list">
            <li><a href="#home" class="posmovi-mobile-nav-link page-scroll"><i class="fas fa-home"></i>Inicio</a></li>
            <li>
                <a href="https://wa.me/50670243401?text=Hola%2C%20vengo%20desde%20Posmovi%20y%20quiero%20ayuda%20con%20el%20registro%20de%20mi%20licencia%20para%20el%20sistema"
                    target="_blank" rel="noopener noreferrer"
                    class="posmovi-mobile-nav-link">
                    <i class="fab fa-whatsapp"></i>Contactar
                </a>
            </li>
        </ul>
    </div>
    <section id="register-form-section">
        <div class="particles-bg"></div>
        <div class="section-overlay"></div>
        <div class="form-container">
            <div class="form-header">
                <img src="<?php echo $posmoviLogoPath; ?>" alt="Logo Posmovi" class="form-header-logo">
                <div class="form-header-text">
                    <h3 class="form-title">Registro Licencia POSMOVI</h3>
                    <p class="form-subtitle">Bienvenido, regístrate para mejorar tu <span id="dynamic-word">Negocio</span>.</p>
                </div>
            </div>

            <div class="progress-rail animate-shimmer">
                <div class="progress-bar animate-shimmer"></div>
            </div>

            <div class="stepper-wrapper">
                <div class="stepper-progress-bar">
                    <div class="stepper-progress"></div>
                </div>
                <ul class="stepper-list">
                    <li class="stepper-item" data-step="1">
                        <div class="stepper-icon"><i class="fas fa-building"></i></div>
                        <div class="stepper-label">
                            <h4>Negocio</h4>
                            <p>Datos de tu empresa</p>
                        </div>
                    </li>
                    <li class="stepper-item" data-step="2">
                        <div class="stepper-icon"><i class="fas fa-globe-americas"></i></div>
                        <div class="stepper-label">
                            <h4>País</h4>
                            <p>Información de tu país</p>
                        </div>
                    </li>
                    <li class="stepper-item" data-step="3">
                        <div class="stepper-icon"><i class="fas fa-user-tie"></i></div>
                        <div class="stepper-label">
                            <h4>Usuario</h4>
                            <p>Información del administrador</p>
                        </div>
                    </li>
                </ul>
            </div>
            <form onsubmit="return false;">
                <input type="hidden" name="_token" id="_token" value="">
                <div class="form-step" id="step-1">
                    <input id="product_designsoft_id" style="display: none;" value="<?php echo Constante::PRODUCT_ID ?>">
                    <input id="company_type_id" style="display: none;" value="<?php echo isset($company_type_id) ? $company_type_id : 4 ?>">
                    <input id="user_presale_token" style="display: none;">
                    <div class="form-grid">
                        <div class="form-group">
                            <label for="company_name">Empresa</label>
                            <div class="input-with-icon">
                                <i class="fas fa-building"></i>
                                <input id="company_name" name="company_name" type="text" placeholder="Nombre del negocio/PYMES" required />
                            </div>
                            <div class="field-error" aria-live="polite"></div>
                        </div>
                        <div class="form-group">
                            <label for="short_name">Nombre comercial</label>
                            <div class="input-with-icon">
                                <i class="fas fa-tag"></i>
                                <input id="short_name" name="short_name" type="text" placeholder="Nombre Comercial" required />
                            </div>
                            <div class="field-error" aria-live="polite"></div>
                        </div>
                        <div class="form-group">
                            <label for="company_email">Correo del negocio</label>
                            <div class="input-with-icon">
                                <i class="fas fa-at"></i>
                                <input id="company_email" name="company_email" type="text" placeholder="correo@correo.com" required />
                            </div>
                            <div class="field-error" aria-live="polite"></div>
                        </div>
                        <div class="form-group">
                            <label for="identification_type">Tipo de identificación <i class="fas fa-question-circle help-icon" data-tooltip-text="Seleccione su documento de identidad oficial (Cédula, DNI, ID, etc.)."></i></label>
                            <select id="identification_type" name="identification_type" required>
                                <?php if (isset($default_data->identification_type))
                                    foreach ($default_data->identification_type as $com_it) {
                                ?>
                                    <option value="<?php echo $com_it->id ?>"> <?php echo $com_it->name ?></option>
                                <?php }
                                else { ?>
                                    <option value="1">Cedula fisica</option>
                                <?php } ?>
                                <option value="__id_alias">ID</option>
                                <option value="__other_alias">Otros</option>
                            </select>
                            <div class="field-error" aria-live="polite"></div>
                        </div>
                        <div class="form-group">
                            <label for="identification">Número de identifación</label>
                            <div class="input-with-icon">
                                <i class="fas fa-id-card"></i>
                                <input id="identification" name="identification" type="text" inputmode="numeric" pattern="[0-9]+" placeholder="1-1234-5678" required />
                            </div>
                            <div class="field-error" aria-live="polite"></div>
                        </div>
                        <div class="form-group">
                            <label for="company_phone">Teléfono</label>
                            <div class="input-with-icon" id="company_phone_content">
                                <i hidden="hidden" class="fas fa-phone-alt"></i>
                                <input id="company_phone" name="company_phone" type="tel" inputmode="numeric" pattern="[0-9]+" placeholder="2222-2222" class="phone_number_format" required />
                            </div>
                            <div class="field-error" aria-live="polite"></div>
                        </div>
                        <div class="form-group">
                            <label for="address">Dirección</label>
                            <div class="input-with-icon">
                                <i class="fas fa-map-marker-alt"></i>
                                <input id="address" name="address" type="text" placeholder="Ubicación de la compañia" required />
                            </div>
                            <div class="field-error" aria-live="polite"></div>
                        </div>
                        <div class="form-group">
                            <label for="printer_type">Tipo de impresión <i class="fas fa-question-circle help-icon" data-tooltip-text="Elija el formato para sus facturas: 'Punto de venta' para tiquetes o 'A4' para hojas estándar."></i></label>
                            <select id="printer_type" name="printer_type">
                                <option value="1" selected>Punto de venta</option>
                                <option value="2">A4</option>
                            </select>
                        </div>
                        <div class="form-group form-group-terms">
                            <div class="terms-inline">
                                <label class="terms-switch" for="accept_terms">
                                    <input id="accept_terms" name="accept_terms" type="checkbox" checked="checked" />
                                    <span class="terms-slider" aria-hidden="true"></span>
                                </label>
                                <a class="terms-link" href="https://posmovi.com/terminos-y-condiciones/" target="_blank" rel="noopener noreferrer">Acepto los términos y condiciones</a>
                            </div>
                            <div class="field-error" aria-live="polite"></div>
                        </div>
                    </div>
                    <div class="form-actions">
                        <div class="form-step-info">
                            <i class="fas fa-chart-line"></i>
                            <p id="step-1-info-text">Nuestros clientes organizan su inventario y facturación desde el primer día.</p>
                        </div>
                        <button type="button" id="activate-step-2" class="btn-next">Continuar <i class="fas fa-arrow-right"></i></button>
                    </div>
                </div>
                <div class="form-step" id="step-2">
                    <div class="form-grid">
                        <div class="form-group">
                            <label for="country_id">País<i class="fas fa-flag"></i></label>
                            <select id="country_id" name="country_id" onchange="showCurrencyDefault()">
                                <?php if (isset($default_data->country_list)) {
                                    foreach ($default_data->country_list as $cou) { ?>
                                        <option code_iso="<?php echo $cou->ISO_code_alfa_2 ?>" currency_symbol="<?php echo $cou->currency_symbol ?>" country_name=" <?php echo $cou->name ?>" value="<?php echo $cou->id ?>"> <?php echo $cou->name ?></option>
                                    <?php }
                                } else { ?>
                                    <option value="47">Costa Rica</option>
                                <?php } ?>
                            </select>
                        </div>
                        <div class="form-group">
                            <label for="currency_id">Moneda<i class="fas fa-money-bill-wave"></i></label>
                            <select id="currency_id" name="currency_id">
                                <?php if (isset($default_data->currency_list)) {
                                    foreach ($default_data->currency_list as $cou) { ?>
                                        <option value="<?php echo $cou->id ?>"><?php echo $cou->symbol . '-' . $cou->name ?></option>
                                    <?php }
                                } else { ?>
                                    <option value="47">Colon</option>
                                <?php } ?>
                            </select>
                        </div>
                        <div class="form-group">
                            <label for="time_zone_id">Zona horaria<i class="fas fa-calendar-alt"></i></label>
                            <select id="time_zone_id" name="time_zone_id">
                                <?php if (isset($default_data->timezone_list) && !empty($default_data->timezone_list)) {
                                    foreach ($default_data->timezone_list as $tz) { ?>
                                        <option value="<?php echo $tz->id ?>" data-name="<?php echo $tz->name ?>"><?php echo $tz->display_name ?></option>
                                    <?php }
                                } else { ?>
                                    <option value="1">America/Costa-Rica</option>
                                <?php } ?>
                            </select>
                        </div>
                        <div class="form-group" aria-hidden="true">
                            <label style="visibility: hidden;">Campo Oculto</label>
                            <div class="input-with-icon">
                                <input type="text" style="visibility: hidden;" tabindex="-1">
                            </div>
                        </div>
                    </div>
                    <div class="form-actions">
                        <div class="form-step-info">
                            <i class="fas fa-landmark"></i>
                            <p id="step-2-info-text">Nuestros clientes configuran impuestos y monedas para operar sin fronteras.</p>
                        </div>
                        <button type="button" class="btn-prev" data-target="1"><i class="fas fa-arrow-left"></i> Volver</button>
                        <button type="button" id="activate-step-3" class="btn-next">Continuar <i class="fas fa-arrow-right"></i></button>
                    </div>
                </div>
                <div class="form-step" id="step-3">
                    <div class="form-grid">
                        <div class="form-group">
                            <label for="user_name">Nombre y apellidos</label>
                            <div class="input-with-icon">
                                <i class="fas fa-user"></i>
                                <input id="user_name" name="user_name" type="text" placeholder="Nombre del usuario" required />
                            </div>
                            <div class="field-error" aria-live="polite"></div>
                        </div>
                        <div class="form-group">
                            <label for="user_identification_type">Tipo de identificación</label>
                            <select id="user_identification_type" name="user_identification_type" required>
                                <?php if (isset($default_data->identification_type)) {
                                    foreach ($default_data->identification_type as $us_it) { ?>
                                        <option value="<?php echo $us_it->id ?>"><?php echo $us_it->name ?></option>
                                    <?php }
                                } else { ?>
                                    <option value="1">Cedula fisica</option>
                                <?php } ?>
                                <option value="__id_alias">ID</option>
                                <option value="__other_alias">Otros</option>
                            </select>
                            <div class="field-error" aria-live="polite"></div>
                        </div>
                        <div class="form-group">
                            <label for="user_identification">Identificación</label>
                            <div class="input-with-icon">
                                <i class="fas fa-id-card-alt"></i>
                                <input id="user_identification" name="user_identification" type="text" inputmode="numeric" pattern="[0-9]+" placeholder="1-1234-5678" required />
                            </div>
                            <div class="field-error" aria-live="polite"></div>
                        </div>
                        <div class="form-group">
                            <label for="user_email">Correo</label>
                            <div class="input-with-icon">
                                <i class="fas fa-envelope"></i>
                                <input id="user_email" name="user_email" type="text" placeholder="correo@correo.com" required />
                            </div>
                            <div class="field-error" aria-live="polite"></div>
                        </div>
                        <div class="form-group">
                            <label for="user_phone">Teléfono</label>
                            <div class="input-with-icon" id="user_phone_content">
                                <i hidden="hidden" class="fas fa-mobile-alt"></i>
                                <input id="user_phone" name="user_phone" type="tel" inputmode="numeric" pattern="[0-9]+" placeholder="8888-8888" class="phone_number_format" required />
                            </div>
                            <div class="field-error" aria-live="polite"></div>
                        </div>
                        <div class="form-group">
                            <label for="password">Contraseña</label>
                            <div class="input-with-icon has-toggle">
                                <i class="fas fa-lock"></i>
                                <input id="password" name="password" type="password" placeholder="************" required minlength="6" autocomplete="new-password" />
                                <button type="button" class="toggle-password" aria-label="Mostrar u ocultar contraseña" aria-pressed="false">
                                    <i class="fa-solid fa-eye" aria-hidden="true"></i>
                                </button>
                            </div>
                            <div class="field-error" aria-live="polite"></div>
                        </div>
                        <div class="form-group">
                            <label for="whatsapp">WhatsApp</label>
                            <div class="input-with-icon" id="user_whatsapp_phone_content">
                                <i hidden="hidden" class="fab fa-whatsapp"></i>
                                <input id="amount_payment" value="45" style="display:none;">
                                <input id="whatsapp" name="whatsapp" type="tel" inputmode="numeric" pattern="[0-9]+" placeholder="6060-6060" class="phone_number_format" required />
                            </div>
                            <div class="field-error" aria-live="polite"></div>
                        </div>
                        <div class="form-group form-help-sales">
                            <div class="sales-help-card">
                                <div class="sales-help-copy">
                                    <span>¿Tienes dudas?</span>
                                    <p>En caso de cualquier duda, contacta a Ventas.</p>
                                </div>
                                <a href="https://wa.me/50663376336?text=Hola%2C%20vengo%20desde%20Posmovi%20y%20necesito%20ayuda%20con%20el%20registro%20de%20mi%20licencia"
                                    class="sales-help-button"
                                    target="_blank"
                                    rel="noopener noreferrer">
                                    <i class="fab fa-whatsapp"></i> Contactar a Ventas
                                </a>
                            </div>
                        </div>
                    </div>
                    <div class="form-actions">
                        <div class="form-step-info">
                            <i class="fas fa-users-cog"></i>
                            <p id="step-3-info-text">Nuestros clientes gestionan usuarios y permisos para un control total.</p>
                        </div>
                        <button type="button" class="btn-prev" data-target="2"><i class="fas fa-arrow-left"></i> Volver</button>
                        <button type="button" id="activate-step-4" class="btn-next">Enviar solicitud <i class="fas fa-paper-plane"></i></button>
                    </div>
                </div>
            </form>
        </div>
        <div class="post-submission-contact">
            <p>¿Necesitas ayuda con tu registro? Nuestro equipo de Soporte puede orientarte.</p>
            <a href="https://wa.me/50683041303?text=Hola,%20vengo%20desde%20Posmovi.%20Ya%20envié%20mi%20solicitud%20de%20registro%20de%20licencia%20y%20necesito%20soporte%20para%20validar%20mi%20cuenta." class="whatsapp-button" target="_blank" rel="noopener noreferrer">
                <i class="fab fa-whatsapp"></i> Contactar a Soporte
            </a>
        </div>
    </section>
    <section class="faq-section" id="faq-section">
        <div id="particles-faq"></div>
        <div class="faq-container">
            <div class="faq-header">
                <p class="subtitle">Resolviendo Dudas</p>
                <h2 class="title">Preguntas <span class="highlight">Frecuentes</span></h2>
            </div>

            <div class="faq-accordion">
                <div class="faq-item">
                    <button class="faq-question">
                        <span>¿Puedo gestionar mi negocio desde cualquier dispositivo?</span>
                        <svg class="faq-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M12 4V20M4 12H20" stroke-linecap="round" stroke-linejoin="round" />
                        </svg>
                    </button>
                    <div class="faq-answer">
                        <p>Sí. Nuestro sistema es 100% en la nube, permitiéndote gestionar ventas, inventario, facturación electrónica y clientes desde computadoras, tablets o celulares.</p>
                    </div>
                </div>

                <div class="faq-item">
                    <button class="faq-question">
                        <span>¿Cómo funciona el módulo de ruteo para entregas?</span>
                        <svg class="faq-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M12 4V20M4 12H20" stroke-linecap="round" stroke-linejoin="round" />
                        </svg>
                    </button>
                    <div class="faq-answer">
                        <p>Controlas todas tus entregas con estados en tiempo real: visualiza rutas pendientes, productos en camino y entregas completadas desde un solo panel.</p>
                    </div>
                </div>

                <div class="faq-item">
                    <button class="faq-question">
                        <span>¿Qué es el Despacho de Bodega y cómo me ayuda?</span>
                        <svg class="faq-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M12 4V20M4 12H20" stroke-linecap="round" stroke-linejoin="round" />
                        </svg>
                    </button>
                    <div class="faq-answer">
                        <p>Optimiza la gestión de inventarios y despacho de productos. Controla recepción, almacenamiento y entregas con precisión en tiempo real.</p>
                    </div>
                </div>

                <div class="faq-item">
                    <button class="faq-question">
                        <span>¿Qué tipo de reportes puedo generar?</span>
                        <svg class="faq-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M12 4V20M4 12H20" stroke-linecap="round" stroke-linejoin="round" />
                        </svg>
                    </button>
                    <div class="faq-answer">
                        <p>Genera reportes de ventas, inventario, movimientos de caja, productos más vendidos, clientes frecuentes y análisis de rendimiento en tiempo real desde el dashboard.</p>
                    </div>
                </div>

                <div class="faq-item">
                    <button class="faq-question">
                        <span>¿Qué pasa si se cae el internet durante una venta?</span>
                        <svg class="faq-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M12 4V20M4 12H20" stroke-linecap="round" stroke-linejoin="round" />
                        </svg>
                    </button>
                    <div class="faq-answer">
                        <p>Nuestra función de facturación offline te permite seguir registrando ventas y emitiendo comprobantes sin conexión. Al recuperar internet, todo se sincroniza automáticamente.</p>
                    </div>
                </div>
            </div>
        </div>
    </section>
    <footer class="posmovi-footer">
        <div class="posmovi-footer-container">
            <div class="footer-column-main">
                <div class="footer-brand">
                    <img src="<?php echo $posmoviLogoPath; ?>" alt="POSMOVI Logo" class="footer-logo">
                    <span class="footer-brand-text">POSMOVI</span>
                </div>
                <p class="footer-description">La solución completa para la gestión inteligente de tu negocio.</p>
                <div class="footer-social-links">
                    <a href="https://www.facebook.com/posmovi" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><i class="fab fa-facebook-square"></i></a>
                    <a href="https://www.instagram.com/posmovi" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><i class="fab fa-instagram"></i></a>
                    <a href="https://posmovi.com/" target="_blank" rel="noopener noreferrer" aria-label="Sitio web"><i class="fas fa-globe"></i></a>
                </div>
            </div>
            <div class="footer-column-links">
                <h3 class="footer-title">Contacto</h3>
                <ul class="footer-list">
                    <li><a href="mailto:info@designsoftcr.com">info@designsoftcr.com</a></li>
                    <li><a href="mailto:ventas@designsoftcr.com">ventas@designsoftcr.com</a></li>
                    <li><a href="tel:+50627641212">+506 2764 1212</a></li>
                    <li><a href="https://wa.me/50683041303" target="_blank" rel="noopener noreferrer">+506 8304 1303</a></li>
                </ul>
            </div>
            <div class="footer-column-links">
                <h3 class="footer-title">Beneficios</h3>
                <ul class="footer-list">
                    <li><span>Fácil configuración</span></li>
                    <li><span>Certificado SSL</span></li>
                    <li><span>Soporte 24/7</span></li>
                </ul>
            </div>
            <div class="footer-column-links">
                <h3 class="footer-title">Integración</h3>
                <ul class="footer-list">
                    <li><span>Botón de pago BAC</span></li>
                    <li><span>PayPal</span></li>
                    <li><span>Sinpe Móvil</span></li>
                </ul>
            </div>
        </div>
        <div class="posmovi-footer-bottom">
            <p>© Copyrights <?php echo date('Y') ?> por <a href="https://www.designsoftcr.com" target="_blank" rel="noopener noreferrer">designsoftcr.com</a></p>
            <a href="https://posmovi.com/terminos-y-condiciones/" target="_blank" rel="noopener noreferrer">Términos y condiciones</a>
        </div>
    </footer>
    <a href="#" id="posmovi-back-to-top" class="posmovi-back-to-top" aria-label="Volver arriba">
        <i class="fas fa-arrow-up"></i>
    </a>
    <script src="<?php echo ('public/js/vendor/modernizr-3.6.0.min.js') ?> "></script>
    <script src="<?php echo ('public/js/vendor/jquery-3.5.0.js') ?> "></script>
    <script src="<?php echo ('public/js/bootstrap.min.js') ?> "></script>
    <script src="<?php echo ('public/js/jquery.easing.min.js') ?> "></script>
    <script src="<?php echo ('public/js/jquery.appear.min.js') ?> "></script>
    <script src="<?php echo ('public/js/jquery.magnific-popup.min.js') ?> "></script>
    <!-- <script src="<?php echo ('public/js/main.js') ?> "></script> -->
    <script src="<?php echo ('public/js/presale_register.js') ?>" type="text/javascript"></script>
    <script src="https://unpkg.com/sweetalert/dist/sweetalert.min.js"></script>
    <script src="<?php echo ('public/plugins/tooltip/js/jquery.tooltip.js') ?>" type="text/javascript"></script>
    <script src="<?php echo ('public/plugins/intlTelInput/js/intlTelInput.js') ?>" type="text/javascript"></script>
    <script src="<?php echo ('public/js/admin_presale_phone.js') ?>" type="text/javascript"></script>
    <script src="<?php echo ('public/plugins/chosen/chosen.jquery.js') ?>" type="text/javascript"></script>
    <script>
        $(function() {
            setTimeout(function() {
                $('#a_register').click()
            }, 500);
        })
        var country_code_company = "<?php echo (isset($country_code)) ? $country_code : 'CR' ?>";
        var utilsScriptCompany = "<?php echo ('public/plugins/intlTelInput/js/utils.js')  ?>";

        $(".tooltip-help").each(function(indice, elemento) {
            $(elemento).tooltip();
        });

        $("select").chosen({
            placeholder_text_single: 'Seleccionar opción'
        });
    </script>
    <script src="https://cdn.jsdelivr.net/npm/particles.js@2.0.0/particles.min.js"></script>
    <script src="<?php echo ('public/js/script.js') ?>" type="text/javascript"></script>
</body>

</html>


<?php

$RegisterController = new RegisterController();

if (isset($_POST['option'])) {
    switch ($_POST['option']) {
        case 'get_country_presale':
            echo $RegisterController->get_country_presale($_POST['latitude'], $_POST['longitude']);
            return 1;;
        case 'send_presale':
            echo $RegisterController->send_presale($_POST['data']);
            return 1;;
        case 'validate_token':
            echo $RegisterController->validate_token($_POST['token']);
            return 1;;
        case 'send_registration_confirmation_email':
            echo $RegisterController->send_registration_confirmation_email($_POST['data']);
            return 1;;
        case 'get_plan_list':
            echo $RegisterController->get_plan_list($_POST['country_id'], $_POST['app_id']);
            return 1;;

        case 'generate_user_token':
            echo $RegisterController->generate_user_token($_POST['whatsapp_phone'] , $_POST['amount_payment']);
            return 1;;


    }
}

class RegisterController
{


    public static function get_data($product_id)
{
    // --- Datos Fijos y Exclusivos para Taller Alpha ---
    $product_name = "Taller Alpha";
    $product_logo_image = "talleralpha.png";
    $title_header = 'El mejor sistema para administrar tu TALLER!';
    $download_app_playstore = 'https://play.google.com/store/apps/details?id=com.designsoftcr.talleralpha&hl=es_CR';
    $download_app_store = '';
    $video_product = 'https://www.youtube.com/watch?v=SWJ8yfg8zkQ';
    $product_demo = 'http://demo.talleralpha.com';
    $color_aplication = '#0061AC';
    $cover_video_product = 'talleralpha-cover-video.jpg';
    $defualt_product_image = 'talleralpha-main-product-image.png';
    $product_image_mobile = [
        'talleralpha-mobile-img-1.png', 'talleralpha-mobile-img-2.png', 'talleralpha-mobile-img-3.png', 'talleralpha-mobile-img-4.png', 'talleralpha-mobile-img-5.png'
    ];
    // --- Fin de Datos Fijos ---

    $ip = $_SERVER['REMOTE_ADDR'];
    $country_code = 'CR';
    if (is_string($ip) && strlen(trim($ip)) > 0) {
        $details = self::curl_get_file_contents("https://ip-api.io/json/{$ip}");
        if (isset($details->country_code)) {
            $country_code = $details->country_code;
        }
    }

    return [
        "product_name" => $product_name,
        "product_icon" => $product_logo_image,
        "title_header" => $title_header,
        "download_app_playstore" => $download_app_playstore,
        "download_app_store" => $download_app_store,
        "product_demo" => $product_demo,
        "color_aplication" => $color_aplication,
        "video_product" => $video_product,
        "cover_video_product" => $cover_video_product,
        "defualt_product_image" => $defualt_product_image,
        "product_image_mobile" => $product_image_mobile,
        'default_data' => self::get_default_data(),
        'country_code' => $country_code
    ];
}


    public static function curl_get_file_contents($url)
    {
        $c = curl_init();
        curl_setopt($c, CURLOPT_RETURNTRANSFER, 1);
        curl_setopt($c, CURLOPT_FOLLOWLOCATION, 1);
        curl_setopt($c, CURLOPT_URL, $url);
        $contents = curl_exec($c);

        $status = curl_getinfo($c, CURLINFO_HTTP_CODE);

        curl_close($c);

        return ((((int)$status >= 200) && ((int)$status <= 202)) ? json_decode($contents) : json_decode('{}'));
    }


    public function send_presale($data)
    {


        $url = "https://www.posfacturar.com/designsoft_app/public/presales/add_presale";
        $cURLConnection = curl_init($url);
        curl_setopt($cURLConnection, CURLOPT_POST, 1);
        curl_setopt($cURLConnection, CURLOPT_POSTFIELDS, json_encode($data));
        curl_setopt($cURLConnection, CURLOPT_HTTPHEADER, array('Content-Type:application/json'));
        curl_setopt($cURLConnection, CURLOPT_SSL_VERIFYPEER, 0);
        curl_setopt($cURLConnection, CURLOPT_RETURNTRANSFER, true);
        $apiResponse = curl_exec($cURLConnection);
        curl_close($cURLConnection);
        return $apiResponse;
    }

    public static function get_currency()
    {
        return DB::select('call get_currency()');
    }

    public static function get_time_zone()
    {
        return DB::select('call get_time_zone()');
    }


    public static function get_default_data()
{
    $url = "https://posfacturar.com/designsoft_app/public/presales/get_default_data";
    $cURLConnection = curl_init($url);
    curl_setopt($cURLConnection, CURLOPT_SSL_VERIFYPEER, 0);
    curl_setopt($cURLConnection, CURLOPT_RETURNTRANSFER, true);
    $apiResponse = curl_exec($cURLConnection);
    curl_close($cURLConnection);
    $data = json_decode($apiResponse);

    if (isset($data->timezone_list) && is_array($data->timezone_list)) {
        $formatted_timezones = [];
        foreach ($data->timezone_list as $tz) {
            try {
                $timezone = new DateTimeZone($tz->name);
                $now = new DateTime('now', $timezone);
                $offset = $now->getOffset();
                $offset_prefix = $offset < 0 ? '-' : '+';
                $offset_formatted = gmdate('H:i', abs($offset));

                $tz->display_name = "(UTC {$offset_prefix}{$offset_formatted}) " . str_replace('_', ' ', $tz->name);
                $tz->offset = $offset;
                $formatted_timezones[] = $tz;
            } catch (Exception $e) {
            }
        }

        usort($formatted_timezones, function ($a, $b) {
            return $a->offset - $b->offset;
        });

        $data->timezone_list = $formatted_timezones;
    }

    return $data;
}

    public static function generate_user_token($whatsapp_phone, $amount_payment)
    {
        $url = "https://www.posfacturar.com/designsoft_app/public/admin_licence/generate_sale_new_user_token";
        $params = ['whatsapp_phone' => $whatsapp_phone, 'total_payment' => $amount_payment];
        $cURLConnection = curl_init($url);
        curl_setopt($cURLConnection, CURLOPT_SSL_VERIFYPEER, 0);
        curl_setopt($cURLConnection, CURLOPT_POSTFIELDS, http_build_query($params));

        curl_setopt($cURLConnection, CURLOPT_RETURNTRANSFER, true);
        $apiResponse = curl_exec($cURLConnection);
        curl_close($cURLConnection);
        return $apiResponse;
    }

    public static function get_plan_list($country, $app)
    {
        $url = "https://www.posfacturar.com/designsoft_app/public/api/v2/plan/getPlanes";
        $params = ['country_code' => $country, 'slug' => $app];
        $cURLConnection = curl_init($url);
        curl_setopt($cURLConnection, CURLOPT_SSL_VERIFYPEER, 0);
        curl_setopt($cURLConnection, CURLOPT_POSTFIELDS, http_build_query($params));

        curl_setopt($cURLConnection, CURLOPT_RETURNTRANSFER, true);
        $apiResponse = curl_exec($cURLConnection);
        curl_close($cURLConnection);
        return $apiResponse;
    }


    public static function validate_token($token)
    {
        $url = "https://posfacturar.com/designsoft_app/public/presales/validate_token?token=" . $token;

        $cURLConnection = curl_init($url);
        curl_setopt($cURLConnection, CURLOPT_SSL_VERIFYPEER, 0);
        curl_setopt($cURLConnection, CURLOPT_RETURNTRANSFER, true);
        $apiResponse = curl_exec($cURLConnection);
        curl_close($cURLConnection);
        return json_decode($apiResponse);
    }

    public static function send_registration_confirmation_email($data)
    {
        if (!is_array($data)) {
            return 0;
        }

        $customerName = trim((string)(isset($data['user_name']) ? $data['user_name'] : (isset($data['company_name']) ? $data['company_name'] : 'Cliente')));
        $customerEmail = trim((string)(isset($data['user_email']) ? $data['user_email'] : (isset($data['company_email']) ? $data['company_email'] : '')));
        $customerPhone = trim((string)(isset($data['whatsapp']) ? $data['whatsapp'] : (isset($data['user_phone']) ? $data['user_phone'] : '')));
        $companyName = trim((string)(isset($data['company_name']) ? $data['company_name'] : 'tu negocio'));
            
        if ($customerEmail === '') {
            error_log('RegisterController send_registration_confirmation_email skipped: missing email.');
            return 0;
        }

        $supportPhoneRaw = '50663376336';
        $supportPhoneDisplay = self::format_phone_for_display($supportPhoneRaw);
        $supportWhatsAppUrl = 'https://wa.me/' . preg_replace('/\D+/', '', $supportPhoneRaw) . '?text=' .
            rawurlencode('Hola, completé mi registro en POSMOVI y necesito ayuda para validar la creación de mi cuenta.');

        $subject = 'Registro completado en POSMOVI';
        $htmlTemplate = self::build_registration_confirmation_email_html(
            $customerName,
            $companyName,
            $customerEmail,
            $supportPhoneDisplay,
            $supportWhatsAppUrl
        );

        return self::send_generic_email($customerName, $customerEmail, $customerPhone, $subject, $htmlTemplate) ? 1 : 0;
    }

    private static function send_generic_email($name, $email, $phone, $subject, $htmlTemplate)
    {
        $url = "https://www.posfacturar.com/designsoft_app/public/sales/sendGenericEmail";
        $params = array(
            'name' => $name,
            'email' => $email,
            'phone' => $phone,
            'subject' => $subject,
            'html_template' => $htmlTemplate
        );

        $cURLConnection = curl_init($url);
        curl_setopt($cURLConnection, CURLOPT_POST, 1);
        curl_setopt($cURLConnection, CURLOPT_POSTFIELDS, http_build_query($params, '', '&', PHP_QUERY_RFC3986));
        curl_setopt($cURLConnection, CURLOPT_SSL_VERIFYPEER, 0);
        curl_setopt($cURLConnection, CURLOPT_RETURNTRANSFER, true);
        curl_setopt($cURLConnection, CURLOPT_FOLLOWLOCATION, true);
        $apiResponse = curl_exec($cURLConnection);
        $httpStatus = (int) curl_getinfo($cURLConnection, CURLINFO_HTTP_CODE);
        $curlError = curl_error($cURLConnection);
        curl_close($cURLConnection);

        if ($curlError) {
            error_log('RegisterController sendGenericEmail curl error: ' . $curlError);
            return false;
        }

        if ($httpStatus < 200 || $httpStatus >= 300) {
            error_log('RegisterController sendGenericEmail unexpected status ' . $httpStatus . ': ' . substr((string)$apiResponse, 0, 500));
            return false;
        }

        return true;
    }

    private static function build_registration_confirmation_email_html($customerName, $companyName, $customerEmail, $supportPhoneDisplay, $supportWhatsAppUrl)
    {
        $safeCustomerName = self::escape_html($customerName);
        $safeCompanyName = self::escape_html($companyName);
        $safeCustomerEmail = self::escape_html($customerEmail);
        $safeSupportPhoneDisplay = self::escape_html($supportPhoneDisplay);
        $safeSupportWhatsAppUrl = self::escape_html($supportWhatsAppUrl);
        $logoUrl = 'https://posmovi.com/wp-content/uploads/2025/10/posmovi.png';
        $websiteUrl = 'https://posmovi.com/';
        $courseUrl = 'https://www.youtube.com/watch?v=eVWSI15zY4k&list=PLRWZ0MKyqGrcMxM09iEyQQh9byTdLUwCf';
        $safeCourseUrl = self::escape_html($courseUrl);
        $currentYear = date('Y');

        return <<<HTML
<!DOCTYPE html>
<html lang="es">
<body style="margin:0;padding:0;background-color:#f3f8fc;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#16324a;">
    <div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;">
        Confirmación de registro POSMOVI. Revisa los datos de tu solicitud y el contacto de ayuda para validar tu cuenta.
    </div>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;width:100%;background-color:#f3f8fc;">
        <tr>
            <td align="center" style="padding:28px 14px;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:separate;border-spacing:0;max-width:620px;background-color:#ffffff;border:1px solid #d9e7f2;border-radius:20px;overflow:hidden;">
                    <tr>
                        <td style="padding:18px 22px;background-color:#e6f5ff;border-bottom:1px solid #cbe6f6;">
                            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;width:100%;">
                                <tr>
                                    <td style="vertical-align:middle;">
                                        <table role="presentation" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">
                                            <tr>
                                                <td style="vertical-align:middle;padding:0 10px 0 0;">
                                                    <img src="{$logoUrl}" alt="POSMOVI" width="38" style="display:block;width:38px;max-width:38px;height:auto;border:0;outline:none;text-decoration:none;">
                                                </td>
                                                <td style="vertical-align:middle;font-size:22px;line-height:26px;color:#12324a;font-weight:800;letter-spacing:0.3px;">
                                                    POSMOVI
                                                </td>
                                            </tr>
                                        </table>
                                    </td>
                                    <td align="right" style="vertical-align:middle;">
                                        <div style="display:inline-block;padding:6px 10px;border-radius:999px;background-color:#cfeeff;color:#0f547a;font-size:12px;line-height:16px;font-weight:700;">
                                            Confirmación de registro
                                        </div>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>
                    <tr>
                        <td style="padding:28px 26px 18px 26px;">
                            <h1 style="margin:0 0 12px 0;font-size:24px;line-height:30px;color:#12324a;font-weight:800;">Tu registro se completó correctamente</h1>
                            <p style="margin:0;font-size:15px;line-height:24px;color:#415a72;">
                                Ya recibimos la solicitud de registro y nuestro equipo continuará con la validación y creación de tu cuenta en el sistema.
                            </p>
                        </td>
                    </tr>
                    <tr>
                        <td style="padding:0 26px 10px 26px;">
                            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:separate;border-spacing:0;width:100%;background-color:#f7fbff;border:1px solid #dceaf4;border-radius:16px;">
                                <tr>
                                    <td style="padding:18px 18px 8px 18px;">
                                        <p style="margin:0 0 12px 0;font-size:15px;line-height:24px;color:#16324a;">Hola {$safeCustomerName},</p>
                                        <p style="margin:0 0 14px 0;font-size:15px;line-height:24px;color:#415a72;">
                                            Te confirmamos que el registro asociado a <strong>{$safeCompanyName}</strong> fue enviado correctamente.
                                            A continuación te compartimos los datos principales de contacto:
                                        </p>
                                    </td>
                                </tr>
                                <tr>
                                    <td style="padding:0 18px 18px 18px;">
                                        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;width:100%;">
                                            <tr>
                                                <td style="padding:10px 0;border-top:1px solid #e4edf4;font-size:14px;line-height:22px;color:#415a72;width:38%;">Empresa</td>
                                                <td style="padding:10px 0;border-top:1px solid #e4edf4;font-size:14px;line-height:22px;color:#16324a;font-weight:700;">{$safeCompanyName}</td>
                                            </tr>
                                            <tr>
                                                <td style="padding:10px 0;border-top:1px solid #e4edf4;font-size:14px;line-height:22px;color:#415a72;width:38%;">Correo de contacto</td>
                                                <td style="padding:10px 0;border-top:1px solid #e4edf4;font-size:14px;line-height:22px;color:#16324a;font-weight:700;">{$safeCustomerEmail}</td>
                                            </tr>
                                            <tr>
                                                <td style="padding:10px 0;border-top:1px solid #e4edf4;font-size:14px;line-height:22px;color:#415a72;width:38%;">Estado</td>
                                                <td style="padding:10px 0;border-top:1px solid #e4edf4;font-size:14px;line-height:22px;color:#16324a;font-weight:700;">Registro completado</td>
                                            </tr>
                                        </table>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>
                    <tr>
                        <td style="padding:12px 26px 0 26px;">
                            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:separate;border-spacing:0;width:100%;background-color:#f8fbff;border:1px solid #dceaf4;border-radius:16px;">
                                <tr>
                                    <td style="padding:18px;">
                                        <div style="font-size:12px;line-height:16px;font-weight:800;letter-spacing:0.6px;text-transform:uppercase;color:#0f6b96;">Curso POSMOVI</div>
                                        <p style="margin:10px 0 14px 0;font-size:15px;line-height:24px;color:#415a72;">
                                            Mientras validamos la creación de tu cuenta, puedes avanzar con el curso de POSMOVI para conocer las funciones principales del sistema.
                                        </p>
                                        <a href="{$safeCourseUrl}" target="_blank" rel="noopener" style="display:inline-block;padding:12px 18px;background-color:#12324a;color:#ffffff;text-decoration:none;border-radius:999px;font-size:14px;line-height:20px;font-weight:700;">
                                            Ver curso de POSMOVI
                                        </a>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>
                    <tr>
                        <td style="padding:12px 26px 0 26px;">
                            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:separate;border-spacing:0;width:100%;background-color:#eef8ff;border:1px solid #cfe4f4;border-radius:16px;">
                                <tr>
                                    <td style="padding:18px;">
                                        <div style="font-size:12px;line-height:16px;font-weight:800;letter-spacing:0.6px;text-transform:uppercase;color:#0f6b96;">Cobros y ayuda</div>
                                        <p style="margin:10px 0 8px 0;font-size:15px;line-height:24px;color:#415a72;">
                                            Si tienes dudas o necesitas ayuda para validar la creación de tu cuenta, puedes comunicarte con nuestro equipo de cobros:
                                        </p>
                                        <div style="margin-top:16px;">
                                            <a href="{$safeSupportWhatsAppUrl}" target="_blank" rel="noopener" style="display:inline-block;padding:12px 18px;background-color:transparent;color:#16a34a;text-decoration:none;border:1px solid #16a34a;border-radius:999px;font-size:14px;line-height:20px;font-weight:700;">
                                                Contactar a Cobros
                                            </a>
                                        </div>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>
                    <tr>
                        <td style="padding:22px 26px 10px 26px;">
                            <p style="margin:0 0 10px 0;font-size:15px;line-height:24px;color:#415a72;">
                                Próximos pasos:
                            </p>
                            <ul style="margin:0;padding-left:20px;color:#415a72;">
                                <li style="margin-bottom:8px;font-size:15px;line-height:24px;">Revisaremos la información enviada en tu registro.</li>
                                <li style="margin-bottom:8px;font-size:15px;line-height:24px;">Validaremos la creación de tu cuenta en el sistema.</li>
                                <li style="font-size:15px;line-height:24px;">Si deseas apoyo inmediato, puedes escribir al número indicado arriba.</li>
                            </ul>
                        </td>
                    </tr>
                    <tr>
                        <td style="padding:18px 26px 24px 26px;border-top:1px solid #e2ecf4;">
                            <p style="margin:0;font-size:12px;line-height:20px;color:#6b8297;">
                                Este es un correo transaccional generado automáticamente al completar tu registro en POSMOVI.
                            </p>
                            <p style="margin:6px 0 0 0;font-size:12px;line-height:20px;color:#6b8297;">
                                <a href="{$websiteUrl}" target="_blank" rel="noopener" style="color:#1f6e99;text-decoration:none;font-weight:700;">posmovi.com</a> | &copy; {$currentYear} POSMOVI
                            </p>
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>
</html>
HTML;
    }

    private static function format_phone_for_display($phone)
    {
        $digits = preg_replace('/\D+/', '', (string)$phone);
        if ($digits === '') {
            return '';
        }

        if (strlen($digits) === 11 && strpos($digits, '506') === 0) {
            return '+506 ' . substr($digits, 3, 4) . ' ' . substr($digits, 7, 4);
        }

        return '+' . $digits;
    }

    private static function escape_html($value)
    {
        return htmlspecialchars((string)$value, ENT_QUOTES, 'UTF-8');
    }

    public static function get_country_presale($latitude, $longitude)
    {
        $url = "http://api.geonames.org/countryCodeJSON?lat=$latitude&lng=$longitude&username=soporte";
        $cURLConnection = curl_init($url);
        //curl_setopt($cURLConnection, CURLOPT_POST, 1);
        //curl_setopt($cURLConnection, CURLOPT_POSTFIELDS, json_encode($request->all()));
        //curl_setopt( $cURLConnection, CURLOPT_HTTPHEADER, array('Content-Type:application/json'));
        curl_setopt($cURLConnection, CURLOPT_SSL_VERIFYPEER, 0);
        curl_setopt($cURLConnection, CURLOPT_RETURNTRANSFER, true);
        $apiResponse = curl_exec($cURLConnection);
        curl_close($cURLConnection);

        return $apiResponse;
    }


}

?>

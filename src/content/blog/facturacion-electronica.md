---
title: "Facturación electrónica en Costa Rica: guía de la versión 4.4"
h1: "Facturación electrónica en Costa Rica: qué es, cómo funciona y requisitos"
description: "Guía de facturación electrónica en Costa Rica: versión 4.4, Hacienda, TRIBU-CR, CAByS, XML, comprobantes y aspectos que debe revisar un negocio."
pubDate: 2026-08-24
updatedDate: 2026-12-03
author: "Equipo POSMOVI"
category: "Facturación electrónica"
tags: ["facturación electrónica", "factura electrónica Costa Rica", "Hacienda", "TRIBU-CR", "CAByS", "XML", "versión 4.4"]
readTime: 10
featured: true
cover: "../../assets/images/facturacion-electronica-4.4/hero-factura-electronica-4-4-costa-rica.png"
imageAlt: "Emisión de una factura electrónica de Costa Rica desde POSMOVI"
---

La facturación electrónica en Costa Rica es el proceso mediante el cual una persona o empresa genera comprobantes en formato electrónico, los envía para validación y conserva tanto el documento como la respuesta asociada. No se trata solamente de entregar un PDF al cliente: el comprobante contiene datos estructurados que deben ajustarse a las especificaciones establecidas por el Ministerio de Hacienda.

**Respuesta corta:** para facturar electrónicamente, el negocio necesita tener su información tributaria preparada, clasificar correctamente los bienes o servicios, utilizar el tipo de comprobante correspondiente y trabajar con un sistema compatible con las estructuras vigentes. También debe revisar la respuesta de Hacienda y conservar los documentos relacionados con cada operación.

Esta guía explica el proceso desde una perspectiva informativa. Si ya buscas una solución para emitir y administrar comprobantes, conoce el [software de facturación electrónica para negocios](/software-facturacion-electronica/). Para la implementación específica de la estructura vigente, consulta la página de [Factura Electrónica 4.4 en Costa Rica](/factura-electronica-4-4-costa-rica/).

## ¿Qué es la facturación electrónica en Costa Rica?

Un comprobante electrónico documenta una operación comercial mediante una estructura digital definida por la Administración Tributaria. La información incluye, según corresponda, los datos del emisor y receptor, la identificación del documento, las líneas de detalle, impuestos, totales y otros campos necesarios para describir la operación.

La normativa costarricense reconoce distintos comprobantes y documentos asociados. Entre ellos se encuentran la factura electrónica, el tiquete electrónico, la factura electrónica de compra, la factura electrónica de exportación, el recibo electrónico de pago y las notas de crédito y débito. No todos se utilizan en las mismas circunstancias.

El [Reglamento de Comprobantes Electrónicos del Ministerio de Hacienda](https://www.hacienda.go.cr/docs/REGLAMENTO_DE_COMPROBANTES_ELECTRONICOS.pdf) es la referencia oficial para revisar las obligaciones y características generales. Ante una situación tributaria particular, conviene confirmar el tratamiento con un profesional contable o directamente con Hacienda.

## ¿Cómo funciona una factura electrónica?

Aunque el flujo puede variar según el sistema utilizado, normalmente incluye estas etapas:

1. El negocio registra al cliente y los productos o servicios de la venta.
2. El sistema calcula subtotales, descuentos, impuestos y totales según la información configurada.
3. Se genera el comprobante electrónico con la estructura correspondiente.
4. El documento se firma y se transmite mediante los mecanismos habilitados para su validación.
5. Hacienda procesa la información y devuelve un mensaje de respuesta.
6. El negocio consulta el estado, entrega la representación correspondiente al cliente y conserva los archivos vinculados con la operación.

Este intercambio explica por qué un comprobante no debe evaluarse únicamente por su apariencia visual. El XML contiene la información estructurada, mientras que la representación gráfica facilita la lectura por parte de las personas.

## Requisitos que conviene preparar antes de facturar

La configuración depende del tipo de contribuyente y de la operación, pero normalmente se debe revisar:

- Identificación y datos registrados del emisor.
- Actividades económicas relacionadas con la operación.
- Sucursales, terminales y consecutivos que correspondan.
- Información de clientes cuando el comprobante la requiera.
- Productos y servicios con su código CAByS, unidad de medida e impuestos aplicables.
- Condiciones de venta y medios de pago.
- Credenciales, mecanismos de seguridad y acceso necesarios para transmitir documentos.
- Correos u otros medios definidos para entregar la documentación al receptor.

La configuración inicial merece especial atención. Un nombre de producto claro no sustituye una clasificación tributaria correcta, y el sistema no puede decidir por sí solo el tratamiento fiscal de una operación que el negocio no ha definido.

## ¿Qué cambió con la versión 4.4?

La versión 4.4 corresponde a las estructuras técnicas vigentes para la emisión de comprobantes electrónicos en Costa Rica. Hacienda publicó sus anexos, esquemas y documentación técnica para definir los campos, catálogos y validaciones que deben utilizar los sistemas emisores.

La versión 4.4 se estableció en las disposiciones técnicas de la resolución MH-DGT-RES-0027-2024 ([resumen de KPMG](https://kpmg.com/cr/es/home/tendencias/2024/11/newsflash-noviembre-2024-4.html)). De acuerdo con la presentación oficial de Hacienda, la versión 4.4 fue de uso voluntario desde el 1 de abril de 2025 y pasó a ser obligatoria el 1 de septiembre de 2025, después de un periodo de convivencia con la versión anterior. La fuente técnica que debe consultarse ante cualquier actualización es el documento oficial de [Anexos y Estructuras de la versión 4.4](https://www.hacienda.go.cr/docs/ANEXOS_Y_ESTRUCTURAS_V4.4.pdf).

Para un negocio, esto significa que el proveedor de facturación debe mantener su solución alineada con las estructuras y validaciones publicadas. Para una persona desarrolladora, implica trabajar con los esquemas técnicos, códigos y reglas documentados por Hacienda, no únicamente cambiar el número de versión mostrado en pantalla.

## SINPE Móvil y recibo electrónico de pago

Dos cambios de la versión 4.4 afectan la operación diaria:

- **SINPE Móvil** se identifica como medio de pago en el comprobante. Es un cambio en la información que se reporta, según explica [Delfino.cr](https://delfino.cr/2025/09/factura-electronica-4-4-entra-en-vigor-y-cada-pago-por-sinpe-debera-quedar-en-la-factura).
- El **recibo electrónico de pago (REP)** documenta cobros en escenarios definidos, como ciertas ventas a crédito y ventas al Estado. Confirma con tu contador si aplica a tu actividad.

## ¿Qué relación tiene TRIBU-CR con la facturación electrónica?

TRIBU-CR es parte de la plataforma tributaria del Ministerio de Hacienda. Reúne servicios y recursos para la gestión de obligaciones tributarias, entre ellos la Oficina Virtual, avisos, guías y códigos para declaraciones.

Para el usuario de un sistema de facturación, lo importante es distinguir dos funciones:

- El software comercial ayuda a registrar ventas, generar comprobantes y administrar la operación.
- Los sistemas oficiales de Hacienda gestionan la recepción, validación y servicios tributarios que corresponden a la Administración.

POSMOVI no reemplaza la Oficina Virtual ni la función institucional de Hacienda. Su papel es facilitar el proceso operativo del negocio y conectar la facturación con ventas, caja, productos e inventario. Puedes consultar información institucional actualizada en el portal oficial de [TRIBU-CR](https://www.hacienda.go.cr/TRIBU-CR.html).

## ¿Qué es el código CAByS?

CAByS significa Catálogo de Bienes y Servicios. Es una clasificación desarrollada por el Banco Central de Costa Rica en coordinación con el Ministerio de Hacienda para codificar los bienes y servicios comercializados en el país.

El código debe corresponder realmente al producto o servicio ofrecido. No conviene asignar uno solamente porque su nombre parece parecido. Una clasificación incorrecta puede afectar el tratamiento tributario y la calidad de la información del comprobante.

Al preparar el catálogo del negocio:

1. Revisa la descripción y categoría del bien o servicio.
2. Confirma el impuesto aplicable con el criterio contable correspondiente.
3. Registra el código en el producto o servicio para no buscarlo en cada venta.
4. Actualiza la configuración cuando cambie el catálogo oficial o la operación del negocio.

Hacienda y el Banco Central publican actualizaciones del catálogo. Por eso es recomendable trabajar con una fuente vigente y revisar los comunicados oficiales relacionados con [CAByS](https://www.hacienda.go.cr/docs/CP-BCCR-015-2025.pdf).

## XML, representación gráfica y respuesta de Hacienda

Durante una venta suelen intervenir varios archivos o representaciones que cumplen funciones diferentes:

| Elemento | Para qué sirve |
| --- | --- |
| XML del comprobante | Contiene la información estructurada de la operación conforme a la versión aplicable. |
| Firma del documento | Permite verificar la autenticidad e integridad según el mecanismo definido. |
| Mensaje de Hacienda | Informa el resultado del procesamiento o validación del documento. |
| Representación gráfica | Facilita que el cliente consulte la información en un formato legible. |

Guardar solamente el PDF puede dejar incompleto el respaldo del proceso. El negocio debe poder relacionar el comprobante enviado con el mensaje recibido y consultar su estado cuando lo necesite.

## Tipos de comprobantes electrónicos

El documento adecuado depende de la operación. Entre los principales se encuentran:

### Factura electrónica

Documenta ventas de bienes o servicios cuando corresponde identificar al receptor y registrar la operación como factura.

### Tiquete electrónico

Se utiliza en las situaciones previstas para operaciones con consumidor final. No debe elegirse únicamente porque sea más rápido de emitir.

### Notas de crédito y débito

Permiten corregir o ajustar los efectos de un comprobante previamente emitido. El reglamento establece que un comprobante validamente emitido no se elimina simplemente: el ajuste se documenta mediante el documento asociado que corresponda.

### Facturas de compra y exportación

Atienden operaciones con características específicas. Antes de utilizarlas, se debe verificar que la transacción cumpla las condiciones definidas para ese tipo de documento.

### Recibo electrónico de pago

Forma parte de las estructuras contempladas por la versión 4.4 y se utiliza dentro de los escenarios establecidos para documentar pagos relacionados con operaciones a crédito.

## ¿Qué debe ofrecer un software de facturación electrónica?

Además de generar documentos compatibles, una solución comercial debe ayudar a que el proceso sea comprensible para quienes venden y administran el negocio. Al comparar opciones, revisa si permite:

- Configurar la información del emisor y sus actividades.
- Administrar clientes, productos, servicios, impuestos y códigos CAByS.
- Emitir los comprobantes necesarios para la operación real.
- Consultar el estado y la respuesta asociada a los documentos.
- Reenviar o recuperar comprobantes cuando sea necesario.
- Relacionar cada venta con caja, inventario y reportes.
- Aplicar permisos para que cada usuario acceda a las funciones que necesita.
- Trabajar desde los dispositivos utilizados por el negocio.

POSMOVI integra la facturación con otras áreas de la operación. Esto evita registrar la venta en una herramienta y actualizar manualmente el inventario o los reportes en otra. Si deseas evaluar ese flujo, revisa el [software de facturación electrónica de POSMOVI](/software-facturacion-electronica/).

## Errores frecuentes que conviene evitar

### Configurar productos sin revisar CAByS e impuestos

Una carga rápida del catálogo puede generar problemas repetidos en cada comprobante. Es preferible validar primero una muestra de productos y después completar la información restante.

### Confundir el PDF con el comprobante completo

La representación gráfica ayuda a leer la factura, pero el proceso electrónico incluye archivos estructurados y mensajes relacionados.

### No revisar la respuesta del documento

Generar el comprobante no basta. El negocio debe poder identificar si fue procesado y actuar cuando exista un rechazo o una inconsistencia.

### Compartir un único usuario entre todo el personal

Los usuarios y permisos separados facilitan identificar quién realizó una operación, corrigió información o atendió una venta.

### Elegir un sistema sin probar el flujo cotidiano

Antes de contratar, conviene demostrar una venta real: seleccionar cliente, agregar productos o servicios, cobrar, emitir el comprobante, consultar la respuesta y revisar el efecto en inventario y caja.

## Preguntas frecuentes

<div class="article-faq">
  <details>
    <summary>¿Factura electrónica y tiquete electrónico son lo mismo?</summary>
    <p>No. Son tipos de comprobante distintos y se utilizan según las características de la operación y del receptor. El sistema debe permitir elegir el documento correcto, pero la configuración tributaria debe responder a la situación real del negocio.</p>
  </details>
  <details>
    <summary>¿El archivo PDF sustituye el XML?</summary>
    <p>No. El PDF o representación gráfica facilita la lectura. El XML contiene la estructura electrónica del comprobante y forma parte del intercambio técnico.</p>
  </details>
  <details>
    <summary>¿Qué sucede si una factura necesita corrección?</summary>
    <p>El procedimiento depende del estado y del tipo de ajuste. Para un comprobante válidamente emitido, normalmente se utiliza una nota de crédito o débito asociada, en lugar de borrar o reutilizar el documento original.</p>
  </details>
  <details>
    <summary>¿La versión 4.4 sigue siendo relevante?</summary>
    <p>Sí. Es la estructura vigente documentada por Hacienda. Como las especificaciones pueden recibir ajustes, los negocios y proveedores deben revisar siempre las publicaciones oficiales más recientes.</p>
  </details>
  <details>
    <summary>¿POSMOVI sirve únicamente para emitir facturas?</summary>
    <p>No. POSMOVI conecta la facturación con ventas, clientes, productos, inventario, caja y reportes. La disponibilidad y alcance de cada módulo dependen de la configuración y del plan contratado.</p>
  </details>
</div>

## Próximo paso para un negocio en Costa Rica

Primero revisa con tu responsable contable los datos fiscales, actividades, impuestos y clasificación de productos. Después prueba el flujo completo en el software que estés evaluando y confirma cómo se consultan los documentos y respuestas.

Si necesitas conocer la implementación disponible para el país, revisa [Factura Electrónica 4.4 en Costa Rica con POSMOVI](/factura-electronica-4-4-costa-rica/). Si buscas una plataforma comercial que además conecte ventas e inventario, consulta nuestro [software de facturación electrónica para negocios](/software-facturacion-electronica/) o [solicita una demostración](/contacto/).

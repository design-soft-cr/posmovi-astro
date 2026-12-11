import appleSlideImg from "@images/DescargaApp/DescargaAppApple.png";
import googleSlideImg from "@images/DescargaApp/DescargaAppGooglePlay.png";
import webSlideImg from "@images/DescargaApp/LoginWebPM.png";

export const downloadSlides = [
  {
    image: appleSlideImg,
    alt: "Descarga de la app Posmovi en App Store",
    badge: "App Store",
    eyebrow: "Descarga para iPhone",
    title: "Descarga Posmovi",
    titleAccent: "en App Store",
    text: "Instala la app de Posmovi en dispositivos Apple para vender, facturar y consultar tu negocio desde el celular.",
    position: "object-center",
    type: "apple"
  },
  {
    image: googleSlideImg,
    alt: "Descarga de la app Posmovi en Google Play",
    badge: "Google Play",
    eyebrow: "Descarga para Android",
    title: "Lleva Posmovi",
    titleAccent: "en Android",
    text: "Usa la app móvil de Posmovi para gestionar ventas, clientes y operaciones desde cualquier lugar.",
    position: "object-center",
    type: "google"
  },
  {
    image: webSlideImg,
    alt: "Acceso web de Posmovi desde navegador",
    badge: "Acceso Web",
    eyebrow: "Compatible con navegadores",
    title: "Accede desde",
    titleAccent: "tu navegador",
    text: "Posmovi funciona en Chrome, Edge, Firefox y Safari. Es compatible con todos los navegadores modernos, pero recomendamos Firefox.",
    position: "object-center",
    type: "web"
  }
];

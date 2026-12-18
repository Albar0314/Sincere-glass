// SG-PRIVACY-PAGE-V1
import type { Metadata } from "next";
import Link from "next/link";
export const metadata: Metadata = {
  title: "Política de privacidad | Sincere Glass",
  description: "Política de Privacidad de Sincere Glass (Wuhan Xincheng Glass Co., Ltd.). Conozca cómo recopilamos, utilizamos y protegemos los datos de consultas de proyectos B2B enviados a través de sincereglass.com, correo electrónico, WhatsApp y Meta Lead Ads.",
  alternates: {
    canonical: "https://sincereglass.com/privacy"
  },
  robots: {
    index: true,
    follow: true
  }
};
export default function PrivacyPolicyPage() {
  return <main className="bg-white text-brand-dark">
      {/* Header Banner */}
      <section className="bg-brand-dark text-white pt-28 pb-14 md:pt-32 md:pb-16">
        <div className="max-w-4xl mx-auto px-6 md:px-12">
          <p className="text-xs uppercase tracking-wider text-brand-accent font-semibold mb-3">
            Aspectos Legales y Protección de Datos
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Política de Privacidad
          </h1>
          <p className="mt-3 text-sm sm:text-base text-white/70 max-w-2xl leading-relaxed">
            Cómo Sincere Glass (Wuhan Xincheng Glass Co., Ltd. / Hubei Xinzhicheng Glass Co., Ltd.) recopila, utiliza y protege la información de contacto empresarial y de consultas de proyectos.
          </p>
          <p className="mt-4 text-xs text-white/50">
            Fecha de entrada en vigor: 17 de diciembre de 2026 · Última actualización: 17 de diciembre de 2026
          </p>
        </div>
      </section>

      {/* Policy Content */}
      <section className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-6 md:px-12 space-y-10 text-sm sm:text-base leading-relaxed text-brand-muted">
          <div>
            <h2 className="font-display text-xl font-bold text-brand-dark mb-3">
              1. Quiénes Somos
            </h2>
            <p>
              Esta Política de Privacidad se aplica a <strong className="text-brand-dark">sincereglass.com</strong>{" "}
              y a los canales de consultas comerciales relacionados operados por{" "}
              <strong className="text-brand-dark">Wuhan Xincheng Glass Co., Ltd.</strong> and{" "}
              <strong className="text-brand-dark">Hubei Xinzhicheng Glass Co., Ltd.</strong>{" "}
              (denominadas conjuntamente <strong className="text-brand-dark">&quot;Sincere Glass&quot;</strong>, "nosotros" o "nuestro"), fabricante de vidrio arquitectónico con sede en Wuhan, Hubei, China.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-brand-dark mb-3">
              2. Información que Recopilamos
            </h2>
            <p className="mb-3">
              Operamos estrictamente como fabricante de vidrio arquitectónico B2B, al servicio de contratistas, arquitectos, ingenieros de fachada, desarrolladores inmobiliarios e importadores mayoristas. Según la forma en que interactúe con nosotros, podemos recopilar:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong className="text-brand-dark">Formularios de consulta del sitio web:</strong> Nombre, correo electrónico laboral, número de teléfono o WhatsApp, nombre de la empresa, puerto de destino y especificaciones del vidrio del proyecto enviados a través de nuestra ventana de cotización, formulario de contacto o formularios de descarga de guías técnicas.
              </li>
              <li>
                <strong className="text-brand-dark">Anuncios de generación de clientes potenciales de Meta (Facebook e Instagram):</strong>{" "}
                Información que usted envía voluntariamente a través de nuestros formularios instantáneos en Facebook o Instagram, incluidos nombre completo, correo electrónico laboral, número de teléfono/WhatsApp, nombre de la empresa, tipo de vidrio requerido, volumen estimado del proyecto y región de destino.
              </li>
              <li>
                <strong className="text-brand-dark">Comunicaciones directas:</strong> Cronogramas de acristalamiento, planos CAD, listados de cantidades de obra (BOQ) y correspondencia del proyecto que nos envíe por correo electrónico o WhatsApp.
              </li>
              <li>
                <strong className="text-brand-dark">Datos técnicos y de uso:</strong> Registros estándar de acceso al servidor (dirección IP, tipo de navegador, páginas visitadas) y analíticas de usabilidad agregadas, utilizados para mantener la fiabilidad del sitio y mejorar nuestras calculadoras de ingeniería.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-brand-dark mb-3">
              3. Cómo utilizamos su información
            </h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                Revisar sus planos de vidrio arquitectónico para evaluar su viabilidad de fabricación y preparar cotizaciones detalladas EXW, FOB Wuhan o CIF.
              </li>
              <li>
                Comunicarnos directamente con usted por correo electrónico o WhatsApp en relación con su cotización vigente, el envío de muestras, los hitos de producción o la documentación de exportación (como certificados 3C de China, certificados de ensayo de fábrica (MTC) o informes de inspección de terceros).
              </li>
              <li>
                Operar, proteger y mejorar sincereglass.com, incluida la prevención de spam o de envíos automatizados no autorizados.
              </li>
            </ul>
            <p className="mt-3 font-medium text-brand-dark">
              No vendemos, alquilamos ni intercambiamos su información de contacto personal o empresarial con corredores de datos de terceros ni con anunciantes ajenos a nuestra actividad.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-brand-dark mb-3">
              4. Proveedores de servicios externos
            </h2>
            <p className="mb-3">
              Recurrimos a proveedores de infraestructura de confianza, estrictamente para ofrecer nuestro sitio web y procesar sus consultas:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong className="text-brand-dark">Vercel y Cloudflare:</strong> Alojamiento web HTTPS seguro, entrega de contenido y seguridad de red.
              </li>
              <li>
                <strong className="text-brand-dark">Resend:</strong> Envío de correos electrónicos transaccionales para las solicitudes de cotización y los formularios de contacto del sitio web.
              </li>
              <li>
                <strong className="text-brand-dark">Microsoft Clarity:</strong> Análisis agregado de la experiencia del usuario (como el desplazamiento de página y el comportamiento de clics) para identificar elementos defectuosos y mejorar la usabilidad del sitio.
              </li>
              <li>
                <strong className="text-brand-dark">Meta Platforms (Facebook / Instagram):</strong>{" "}
                Entrega de los envíos de Formularios Instantáneos cuando usted responde a nuestros anuncios.
              </li>
              <li>
                <strong className="text-brand-dark">YouTube:</strong> Videos incrustados de producción y control de calidad de la fábrica, que se cargan mediante la interacción del usuario.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-brand-dark mb-3">
              5. Conservación y seguridad de los datos
            </h2>
            <p>
              Toda la información enviada a través de sincereglass.com se transmite mediante conexiones HTTPS cifradas. Conservamos los registros de consultas comerciales y las especificaciones de proyectos únicamente durante el tiempo razonablemente necesario para gestionar cotizaciones, administrar pedidos en curso, respaldar los registros de garantía o aduanas y cumplir con las obligaciones legales aplicables.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-brand-dark mb-3">
              6. Sus derechos y solicitudes de eliminación de datos
            </h2>
            <p>
              Usted puede solicitar el acceso, la rectificación o la eliminación de su información personal de contacto en nuestro poder, o dejar de recibir en cualquier momento el seguimiento comercial. Para realizar una solicitud, envíe un correo electrónico a{" "}
              <a href="mailto:inquiry@sincereglass.com?subject=Privacy%20Request" className="font-semibold text-brand-dark underline decoration-brand-accent underline-offset-2 hover:text-brand-accent">
                inquiry@sincereglass.com
              </a>{" "}
              con el asunto "Privacy Request". Verificaremos y procesaremos su solicitud en un plazo de 7 días hábiles.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-brand-dark mb-3">
              7. Actualizaciones de la política
            </h2>
            <p>
              Podemos actualizar esta Política de Privacidad periódicamente para reflejar cambios operativos, legales o regulatorios. La fecha de «Última actualización» que figura en la parte superior de esta página indica la revisión más reciente.
            </p>
          </div>

          <div className="rounded-xl border border-black/10 bg-brand-lighter p-6">
            <h2 className="font-display text-lg font-bold text-brand-dark mb-3">
              8. Información de contacto
            </h2>
            <p className="mb-3">
              Si tiene alguna pregunta sobre esta Política de Privacidad o sobre cómo gestionamos los datos de su consulta, contáctenos directamente:
            </p>
            <ul className="space-y-1.5 text-sm text-brand-dark">
              <li>
                <strong>Empresa:</strong> Sincere Glass (Wuhan Xincheng Glass Co., Ltd. / Hubei Xinzhicheng Glass Co., Ltd.)
              </li>
              <li>
                <strong>Dirección:</strong> Wujin Industrial Park, Hannan District, Wuhan, Hubei, China
              </li>
              <li>
                <strong>Correo electrónico:</strong>{" "}
                <a href="mailto:inquiry@sincereglass.com" className="underline decoration-brand-accent underline-offset-2 hover:text-brand-accent">
                  inquiry@sincereglass.com
                </a>
              </li>
              <li>
                <strong>WhatsApp:</strong>{" "}
                <a href="https://wa.me/8615927343932" target="_blank" rel="noopener noreferrer" className="underline decoration-brand-accent underline-offset-2 hover:text-brand-accent">
                  +86 159 2734 3932
                </a>
              </li>
            </ul>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link href="/contact" className="px-4 py-2 rounded-md bg-brand-dark text-white text-xs font-semibold hover:bg-brand-dark/90 transition-colors">
                Ir a la página de contacto
              </Link>
              <Link href="/" className="px-4 py-2 rounded-md border border-black/15 text-brand-dark text-xs font-semibold hover:border-brand-dark transition-colors">
                Volver al inicio
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>;
}
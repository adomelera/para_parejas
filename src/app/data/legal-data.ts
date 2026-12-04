/**
 * Datos del titular para las páginas legales.
 * La LSSI obliga a mostrar el NIF y el domicilio fiscal en el aviso legal.
 */
export const LEGAL_OWNER = {
  name: 'Ado Melera',
  nif: '46820409E',
  address: 'Calle Santiago Rusiñol 4, Molins de Rei (Barcelona)',
  email: 'melera.ado@gmail.com',
  phone: '+34 680 760 473',
  site: 'tantraparaparejas.com'
};

export interface LegalSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
}

export interface LegalPage {
  title: string;
  updated: string;
  intro?: string;
  sections: LegalSection[];
}

export type LegalPageId = 'aviso-legal' | 'privacidad' | 'cookies';

export const LEGAL_DATA: Record<LegalPageId, LegalPage> = {
  'aviso-legal': {
    title: 'Aviso legal',
    updated: '30 de noviembre de 2026',
    intro:
      'Este aviso legal regula el uso de la web tantraparaparejas.com, conforme al artículo 10 de la Ley 34/2002 de Servicios de la Sociedad de la Información y de Comercio Electrónico (LSSI).',
    sections: [
      {
        heading: 'Titular de la web',
        paragraphs: [
          `Titular: ${LEGAL_OWNER.name}. NIF: ${LEGAL_OWNER.nif}. Domicilio fiscal: ${LEGAL_OWNER.address}.`,
          `Correo electrónico: ${LEGAL_OWNER.email}. Teléfono: ${LEGAL_OWNER.phone}.`
        ]
      },
      {
        heading: 'Objeto',
        paragraphs: [
          'La web informa sobre clases de tantra para parejas en Barcelona, sesiones privadas de acompañamiento somático y otros servicios relacionados. La información publicada tiene carácter informativo y no sustituye un diagnóstico ni un tratamiento psicológico o médico.',
          'Los precios, fechas y características de cada servicio son los que aparecen en la propia web en el momento de la consulta. La reserva queda confirmada cuando el titular lo comunica expresamente a la persona interesada.'
        ]
      },
      {
        heading: 'Uso de la web',
        paragraphs: [
          'Quien accede a la web se compromete a utilizarla de forma lícita, sin dañar los sistemas, sin intentar acceder a áreas restringidas y sin difundir contenidos ilícitos o que vulneren derechos de terceros.'
        ]
      },
      {
        heading: 'Propiedad intelectual',
        paragraphs: [
          'Los textos, fotografías, ilustraciones, logotipos y el diseño de la web son propiedad del titular o se utilizan con autorización. No se permite su reproducción, distribución o transformación sin consentimiento previo, salvo para compartir enlaces a la propia web.'
        ]
      },
      {
        heading: 'Responsabilidad',
        paragraphs: [
          'El titular cuida la información publicada, pero no garantiza la ausencia de errores ni la disponibilidad ininterrumpida del sitio. Tampoco responde de daños derivados de un uso inadecuado de la web ni del contenido de sitios de terceros enlazados.'
        ]
      },
      {
        heading: 'Modificaciones y legislación aplicable',
        paragraphs: [
          'El titular puede actualizar este aviso en cualquier momento. La relación con los usuarios se rige por la legislación española y, en caso de conflicto, por los juzgados y tribunales que resulten competentes conforme a la normativa de consumo.'
        ]
      }
    ]
  },

  privacidad: {
    title: 'Política de privacidad',
    updated: '30 de noviembre de 2026',
    intro:
      'Esta política explica qué datos personales se recogen a través de la web, con qué finalidad y qué derechos puedes ejercer, conforme al Reglamento (UE) 2016/679 (RGPD) y a la Ley Orgánica 3/2018 (LOPDGDD).',
    sections: [
      {
        heading: 'Responsable del tratamiento',
        paragraphs: [
          `${LEGAL_OWNER.name}, con NIF ${LEGAL_OWNER.nif} y domicilio fiscal en ${LEGAL_OWNER.address}.`,
          `Puedes escribir a ${LEGAL_OWNER.email} para cualquier cuestión relacionada con tus datos.`
        ]
      },
      {
        heading: 'Qué datos se recogen',
        bullets: [
          'Datos que facilitas en el formulario de contacto: nombres, correo electrónico, teléfono opcional, experiencia de interés, modalidad, fecha preferida y comentarios.',
          'El contenido del mensaje si decides escribir por WhatsApp o por correo electrónico.',
          'Datos técnicos de navegación agregados (páginas visitadas, dispositivo y origen aproximado de la visita). Sin tu permiso se recogen sin cookies y sin identificadores que permitan reconocerte; si aceptas las cookies analíticas, la visita puede asociarse a un identificador de navegador.'
        ]
      },
      {
        heading: 'Para qué se usan y con qué base jurídica',
        bullets: [
          'Responder a tu consulta y gestionar una posible reserva: base jurídica del consentimiento y de la ejecución de la relación solicitada.',
          'Enviarte la confirmación y los datos prácticos del taller o de la sesión: ejecución de la relación contractual.',
          'Medir el uso de la web para mejorarla: interés legítimo en conocer de forma agregada y anónima qué contenidos resultan útiles, y consentimiento para las cookies analíticas, que puedes retirar en cualquier momento desde la página de cookies.',
          'Cumplir obligaciones legales, si resultara aplicable: base jurídica del cumplimiento de una obligación legal.'
        ]
      },
      {
        heading: 'Quién puede acceder a los datos',
        paragraphs: [
          'El titular accede a los datos como responsable. Además, se utilizan proveedores que tratan datos por su cuenta y bajo contrato:',
        ],
        bullets: [
          'Web3Forms, para entregar los envíos del formulario por correo electrónico. Puede implicar transferencia a Estados Unidos con garantías contractuales.',
          'Cloudflare, como proveedor de alojamiento y de la red de distribución del sitio.',
          'Google Analytics, para elaborar estadísticas agregadas del uso de la web. Las cookies analíticas solo se crean si las aceptas.',
          'Meta (WhatsApp), únicamente si decides escribir por ese canal y conforme a su propia política.'
        ]
      },
      {
        heading: 'Cuánto tiempo se conservan',
        paragraphs: [
          'Las consultas y solicitudes se conservan mientras dure la conversación y, después, durante el plazo necesario para atender posibles responsabilidades, con un máximo orientativo de doce meses. Los datos de reservas confirmadas se conservan durante la relación y los plazos legales aplicables.',
          'Los datos analíticos se conservan según la configuración de la propiedad de Google Analytics, con un máximo de catorce meses.'
        ]
      },
      {
        heading: 'Tus derechos',
        paragraphs: [
          'Puedes ejercer los derechos de acceso, rectificación, supresión, oposición, limitación del tratamiento y portabilidad escribiendo a la dirección de contacto e identificándote de forma razonable. También puedes retirar el consentimiento para las cookies analíticas desde la página de cookies.',
          'Si consideras que no se han atendido correctamente tus derechos, puedes reclamar ante la Agencia Española de Protección de Datos (www.aepd.es).'
        ]
      },
      {
        heading: 'Menores de edad',
        paragraphs: [
          'Los servicios están dirigidos a personas adultas. No se recogen conscientemente datos de menores de 14 años a través de esta web. Si detectas que se han enviado, escribe para eliminarlos.'
        ]
      },
      {
        heading: 'Seguridad y confidencialidad',
        paragraphs: [
          'Se aplican medidas técnicas y organizativas razonables para proteger la información. La web no graba sesiones ni conversaciones. La confidencialidad es parte esencial del acompañamiento: el contenido de las sesiones no se comparte con terceros salvo obligación legal o riesgo grave para la integridad de alguien.'
        ]
      }
    ]
  },

  cookies: {
    title: 'Política de cookies',
    updated: '4 de diciembre de 2026',
    intro:
      'Esta web usa el mínimo de cookies posible. La analítica funciona de forma anónima y sin cookies salvo que las aceptes, y puedes cambiar tu decisión cuando quieras.',
    sections: [
      {
        heading: 'Cookies y almacenamiento que se usan',
        bullets: [
          'tp-cookies (almacenamiento local, no es una cookie de terceros): guarda si aceptaste o rechazaste la analítica. Duración: hasta que borres los datos del navegador. Es necesaria para recordar tu elección.',
          '_ga y _ga_EFM9PCGBH6 (Google Analytics, solo si aceptas): distinguen visitas y sesiones para elaborar estadísticas más precisas. Duración: hasta 2 años.',
          'Cookies técnicas de la plataforma de alojamiento (Cloudflare), necesarias para servir la web y protegerla frente a abusos.'
        ]
      },
      {
        heading: 'Medición sin cookies',
        paragraphs: [
          'Si rechazas la analítica o todavía no has decidido, Google Analytics recibe únicamente señales agregadas y sin cookies: cuenta que una página se ha visto, sin guardar nada en tu dispositivo y sin identificar tu navegador ni tus visitas anteriores. Es el modo de consentimiento de Google (Consent Mode v2).'
        ]
      },
      {
        heading: 'Qué no se hace',
        paragraphs: [
          'No se usan cookies publicitarias ni de perfilado, no se venden datos y no se crean cookies analíticas antes de tu aceptación. La web no incorpora píxeles de redes sociales.'
        ]
      },
      {
        heading: 'Cómo cambiar tu decisión',
        paragraphs: [
          'Puedes aceptar o rechazar la analítica ahora mismo con el botón de esta página. También puedes borrar las cookies desde la configuración de tu navegador; al volver a entrar, la web te preguntará de nuevo.'
        ]
      }
    ]
  }
};

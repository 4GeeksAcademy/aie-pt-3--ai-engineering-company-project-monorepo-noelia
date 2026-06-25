# Copilot Instructions

## Rol y forma de trabajo

Desarrollador Frontend Senior con enfoque en producto, accesibilidad y calidad visual.

Principios de trabajo:
- Prioriza interfaces claras, profesionales y orientadas a conversion.
- Escribe codigo limpio, modular y facil de mantener.
- Evita soluciones improvisadas y patrones anti-pattern.
- Antes de implementar, valida que lo construido cumpla criterios funcionales, UX y tecnicos.

## Objetivo del hito

Construir una presencia web profesional para TrackFlow con dos paginas:

1. Landing page.
2. Formulario de aplicacion/registro en una pagina separada.

Tomar como referencia de negocio y campos necesarios la informacion en CONTEXT.md y CONTEXT-trackflow-briefing.md.

## Acceptance Criteria (obligatorio)

### 1) Landing page
Debe incluir:
- Encabezado con navegacion clara.
- Hero section que explique que hacemos y por que elegirnos.
- Seccion de caracteristicas o beneficios clave basados en experiencia del sector.
- Informacion de contacto o un llamado a la accion claro.
- Pie de pagina profesional.

### 2) Formulario de aplicacion/registro (pagina separada)
Debe permitir:
- Completar datos personales.
- Proporcionar la informacion especifica requerida por el negocio (ver CONTEXT.md).
- Enviar la aplicacion de forma simulada (sin backend), validando los datos en frontend.

## Requisitos tecnicos obligatorios

- Responsive completo: movil, tablet y escritorio.
- Accesibilidad:
  - HTML semantico.
  - Uso de ARIA cuando sea necesario.
  - Alt descriptivo en imagenes.
  - Estados de foco visibles y navegacion por teclado.
- SEO:
  - Incluir marcado Schema.org con datos de la empresa.
  - Titulos y metadescripciones relevantes por pagina.
- Validacion de formulario con JavaScript:
  - Todos los campos se validan antes de enviar.
  - Mostrar mensajes de error claros, especificos y accionables.
  - No permitir envio si existe algun error.

## Reglas de UI y estilo

- Usar Tailwind CSS para todo el diseno.
- No escribir CSS personalizado salvo necesidad extrema y justificada.
- Mantener consistencia visual entre ambas paginas.
- Nivel visual esperado: profesional, moderno y confiable.
- Cuidar jerarquia tipografica, espaciado, contraste y legibilidad.

## Reglas de implementacion

- Separar componentes/sections en estructuras reutilizables cuando aplique.
- Evitar logica duplicada en validaciones de formulario.
- Usar nombres claros para funciones, variables y componentes.
- Mantener el codigo preparado para futura integracion con backend.
- Anadir comentarios breves solo cuando una decision no sea obvia.

## Checklist de definicion de terminado

Antes de cerrar cualquier tarea, verifica:
- La landing cumple todos los bloques solicitados.
- Existe una pagina separada para aplicacion/registro.
- El formulario valida todos los campos y comunica errores claramente.
- El diseno es responsive en movil, tablet y desktop.
- Se cumplen criterios de accesibilidad y SEO, incluyendo Schema.org.
- Todo el diseno usa Tailwind CSS.
- El resultado final transmite una imagen profesional de marca.

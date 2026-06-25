# Briefing de la Empresa TrackFlow

## 1. Resumen de la Empresa

- Nombre de la empresa: TrackFlow Logistics
- Industria: Operaciones de ultima milla y de almacen
- Regiones operativas: Mexico y Espana
- Modelo principal: Fulfillment de paquetes B2B y B2C con opciones de entrega en el mismo dia y al dia siguiente
- Clientes principales:
  - Marketplaces de ecommerce
  - Cadenas retail con operaciones omnicanal
  - Tiendas pyme que externalizan fulfillment

TrackFlow combina micro-fulfillment urbanos con optimizacion de rutas para la entrega final. La empresa gestiona paquetes desde la recepcion de entrada en almacen hasta la prueba de entrega en la direccion del cliente o en un punto de recogida.

## 2. Mision y Objetivos de Negocio

### Mision
Entregar operaciones de paqueteria confiables, transparentes y costo-eficientes a lo largo de los flujos de almacen y ultima milla.

### Objetivos actuales a 12 meses
- Reducir el costo promedio de entrega por paquete en un 8%.
- Mejorar la tasa de entregas a tiempo del 91% al 96%.
- Reducir en un 15% el tiempo de ciclo pick-pack en almacen.
- Disminuir en un 20% los intentos de entrega fallidos.
- Mejorar al 85% la resolucion en primer contacto de soporte al cliente.

## 3. Contexto Operativo

### Paises y restricciones
- Mexico:
  - Zonas urbanas densas con alta variabilidad de trafico.
  - Fuerte uso de pago contra entrega en regiones seleccionadas.
  - Mayor ambiguedad de direcciones en algunos barrios.
- Espana:
  - Las expectativas de ventanas horarias son mas estrictas en ciudades principales.
  - Las redes de puntos de recogida son mas comunes.
  - El volumen de logistica inversa es relativamente mayor en verticales de moda.

### Niveles de servicio
- Entrega en el mismo dia en areas metropolitanas seleccionadas.
- Entrega nacional al dia siguiente para paquetes estandar.
- Ventanas de entrega programadas para clientes premium.
- Logistica inversa para devoluciones y cambios.

## 4. Dominios de Negocio Principales

### 4.1 Operaciones de Almacen
- Recepcion de entrada y controles de calidad.
- Putaway y asignacion de almacenamiento.
- Picking y packing de pedidos.
- Clasificacion por ruta, zona o socio transportista.
- Preparacion de salida y despacho.

### 4.2 Operaciones de Ultima Milla
- Planificacion de rutas y reruteo dinamico.
- Asignacion de repartidores y gestion de turnos.
- Seguimiento de intentos de entrega.
- Prueba de entrega (firma, foto, OTP).
- Gestion de excepciones (sin respuesta, direccion incorrecta, paquete danado).

### 4.3 Experiencia de Cliente y Soporte
- Visibilidad del envio y notificaciones de ETA.
- Gestion de reclamaciones e incidentes.
- Coordinacion de devoluciones y reembolsos con merchants.
- Reportes de SLA y revisiones de servicio por cuenta.

## 5. Entidades Clave y Vocabulario de Datos

Usa estos nombres de entidades de forma consistente en servicios, esquemas y prompts.

### Entidades primarias
- Merchant: Cliente empresarial que envia paquetes mediante TrackFlow.
- Order: Pedido de venta del merchant que puede incluir uno o mas paquetes.
- Parcel: Unidad fisica de envio con seguimiento independiente.
- Warehouse: Instalacion donde se reciben, almacenan y despachan paquetes.
- Route: Secuencia planificada de paradas de entrega.
- Stop: Ubicacion de entrega o recogida dentro de una ruta.
- Driver: Repartidor asignado a una o mas rutas.
- DeliveryAttempt: Un intento unico de entrega de un paquete.
- Incident: Incidencia operativa que afecta SLA, calidad o experiencia de cliente.
- ReturnOrder: Flujo de logistica inversa para paquetes devueltos.

### Identificadores importantes
- parcel_id
- order_id
- merchant_id
- warehouse_id
- route_id
- driver_id
- attempt_id
- incident_id

## 6. Modelo de Ciclo de Vida y Estados

### Progresion de estados de paquete
1. CREATED
2. RECEIVED_AT_WAREHOUSE
3. PICKED
4. PACKED
5. SORTED
6. OUT_FOR_DELIVERY
7. DELIVERY_ATTEMPTED
8. DELIVERED o FAILED_DELIVERY
9. RETURN_INITIATED (opcional)
10. RETURN_COMPLETED (opcional)

### Motivos comunes de fallo
- CUSTOMER_NOT_AVAILABLE
- ADDRESS_NOT_FOUND
- ACCESS_RESTRICTED
- PAYMENT_ISSUE
- PARCEL_DAMAGED
- WEATHER_OR_TRAFFIC_DISRUPTION

## 7. Metricas y Definiciones de KPI

Usa estas definiciones de KPI en dashboards y analisis.

- on_time_delivery_rate = delivered_on_or_before_eta / total_delivered
- first_attempt_success_rate = delivered_first_attempt / total_out_for_delivery
- failed_delivery_rate = failed_deliveries / total_delivery_attempts
- avg_delivery_cost_per_parcel = total_last_mile_cost / total_delivered_parcels
- warehouse_cycle_time_minutes = avg(dispatch_timestamp - received_timestamp)
- claim_rate = parcels_with_claim / total_delivered_parcels
- return_rate = returned_parcels / total_delivered_parcels
- courier_utilization = active_delivery_time / paid_shift_time

## 8. Riesgos Operativos y Restricciones

- La calidad de ETA se degrada rapidamente cuando las senales de trafico estan desactualizadas.
- La calidad de normalizacion de direcciones es desigual entre fuentes de datos.
- Las ausencias de repartidores generan picos de reasignacion tardia de rutas.
- Los dias de campanas pico producen cuellos de botella en almacen.
- La categorizacion manual de incidentes crea etiquetas ruidosas para analitica.

## 9. Prioridades de Producto e IA

### Iniciativas prioritarias
- Mejorar la prediccion de ETA usando historial de rutas y contexto en tiempo real.
- Prevenir fallos de entrega mediante scoring de riesgo pre-entrega.
- Alertas tempranas de backlog en almacen.
- Copiloto de soporte para triaje mas rapido de tickets.
- Deteccion de anomalias de SLA por region y tier de cuenta del merchant.

### Guardrails de IA
- Nunca exponer PII en logs, prompts ni exportaciones de analitica.
- Explicar las salidas de scoring para soporte en decisiones operativas.
- Mantener override humano para decisiones de reruteo y cierre de incidentes.
- Monitorear drift del modelo por ciudad y segmento de entrega.

## 10. Supuestos de Datos e Integracion

- Actualizaciones orientadas a eventos desde escaneres de almacen y apps de repartidores.
- Los topicos principales del bus de eventos incluyen:
  - parcel_events
  - route_events
  - incident_events
  - support_ticket_events
- Reportes batch de SLA generados diariamente a las 02:00 hora local del almacen.
- Dashboards de BI consumen tablas curadas del warehouse analitico.

## 11. Convenciones de Nomenclatura Recomendadas

- Usar snake_case para columnas de base de datos y campos de eventos.
- Usar sustantivos en singular para nombres de entidades en modelos de dominio.
- Preferir timestamps explicitos:
  - created_at
  - updated_at
  - dispatched_at
  - delivered_at
- Mantener codigos de pais ISO-3166 alpha-2:
  - MX
  - ES

## 12. Ejemplo de Payload de Evento

```json
{
  "event_type": "DELIVERY_ATTEMPTED",
  "parcel_id": "PCL-2026-00018422",
  "order_id": "ORD-2026-009117",
  "merchant_id": "MRC-3301",
  "route_id": "RTE-MX-CDMX-1459",
  "driver_id": "DRV-881",
  "country_code": "MX",
  "city": "CDMX",
  "attempt_timestamp": "2026-06-25T15:42:11Z",
  "attempt_result": "FAILED_DELIVERY",
  "failure_reason": "CUSTOMER_NOT_AVAILABLE",
  "geo": {
    "lat": 19.4326,
    "lon": -99.1332
  }
}
```

## 13. Alineaciones Clave Entre Equipos

- Codigos de estado y taxonomia de incidentes compartidos.
- Formulas de KPI unificadas entre operaciones, finanzas y producto.
- Nombres de campos de eventos consistentes entre apps de almacen y entrega.
- Flujos estandarizados, con sensibilidad por pais.

---

Este briefing es el contexto fuente para decisiones de dominio de TrackFlow en este monorepo. Si cambian las reglas de negocio, actualiza primero este archivo y luego propaga los cambios a los artefactos de implementacion.

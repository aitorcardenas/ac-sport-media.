---
name: aura-liquida
description: Edita una foto deportiva con el estilo "aura-liquida" (estela/onda líquida ascendente en V que nace de la equipación del atleta hacia el fondo). Úsala cuando el usuario pida el código "aura-liquida", "estela-camiseta", o este estilo de publicación.
---

# Estilo de Publicación `aura-liquida` (Estela Líquida de Equipación)

Este estilo transforma una foto deportiva individual manteniendo al atleta 100% intacto y realista en primer plano mientras los colores y franjas de su equipación se estiran y fluyen hacia arriba en forma de onda líquida/satinada en V llenando la parte superior del encuadre.

## Referencia visual
- Imagen de referencia de estilo guardada en: `Redes/estilo_aura_liquida/referencia_estilo.jpg`

## Procedimiento
1. **Extraer siempre los colores reales de la ropa de los protagonistas**: analizar la foto de entrada y usar **exclusivamente** los colores reales de la equipación/ropa del protagonista o protagonistas de esa foto (camiseta, pantalón/culotte, detalles o ribetes). **Nunca** heredar colores de la imagen de referencia de estilo (por ejemplo, no añadir rojo si la equipación de la foto no lleva rojo).
2. **Invocar al subagente `image-generator`** pasando:
   - La foto original del atleta o protagonistas.
   - La imagen de referencia `Redes/estilo_aura_liquida/referencia_estilo.jpg` (solo para la forma/dinámica del efecto líquido en V, nunca para sus colores).
   - Instrucciones precisas:
     - Mantener al protagonista o protagonistas completamente intactos, nítidos, con su iluminación y pose reales en primer plano, y conservar el suelo/pista/césped en la parte inferior.
     - Desde detrás de los hombros, espalda y cintura de los protagonistas, generar una onda líquida/tejido estirado que fluya hacia el fondo **únicamente con los colores reales de su ropa/equipación**.
     - **Variar la forma del aura en cada foto**: no repetir siempre la misma forma en V; adaptar la geometría, dirección y flujo de la estela líquida a la pose, movimiento y encuadre de cada imagen (por ejemplo: ráfaga diagonal siguiendo un sprint o salto, arco asimétrico, espiral ascendente, abanico amplio o estela envolvente).
     - Usar relación de aspecto vertical (`3:4` en generación, y si se sube a Instagram recortar suavemente a `4:5` `1080×1350` si es necesario).
3. **Guardar y revisar**: copiar el resultado generado a `Redes/estilo_aura_liquida/` (o la carpeta del post correspondiente) y verificar visualmente con `read_file` que el atleta no haya sufrido deformaciones y el efecto fluya limpio.
4. **Opcional (subida a Instagram)**: si el usuario pide subirlo o prepararlo para Instagram, redactar el copy y subirlo como borrador en `ac_sportmedia` sin pulsar **Compartir**.

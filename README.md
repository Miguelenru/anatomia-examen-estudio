# Anatomía y protocolo de espalda · Estudio interactivo

Aplicación web estática (solo español) para preparar el **examen de anatomía** de quiromasaje y repasar el **protocolo de espalda** escribiendo en el cuaderno y autocorrigiendo.

**Sitio publicado:** [https://miguelenru.github.io/anatomia-examen-estudio/](https://miguelenru.github.io/anatomia-examen-estudio/)

## Pestañas

| Pestaña | Contenido |
|--------|-----------|
| **Anatomía** (`#anatomia`) | Preguntas y respuestas del examen (texto verificado del material del curso) + trucos de memoria progresivos |
| **Protocolo de espalda** (`#espalda`) | 34 fichas paso a paso con diagramas, esquemas **SP / EC / C** y cambio de lado |

La pestaña activa se guarda en la URL (`#anatomia` o `#espalda`).

## Cómo estudiar

1. Lee la pregunta o el nombre de la maniobra.
2. Escribe la respuesta o la ficha en tu **cuaderno físico**.
3. Pulsa **Mostrar respuesta** / **Mostrar ficha** (o toca el recuadro oculto) para comprobar.
4. Marca **✅ Lo sé** o **🔁 Repasar** (se guarda en el navegador).
5. Usa **💡** en cada tarjeta: 1.º símbolos · 2.º pista breve · 3.º ocultar.

Barra superior: ocultar/mostrar todo, barajar, orden original o del protocolo, filtros por sección (anatomía) y **Solo repasar**.

## Desarrollo local

Cualquier servidor estático en la raíz del repo (los módulos ES necesitan HTTP):

```bash
python3 -m http.server 8080
```

Abre `http://localhost:8080/#anatomia` o `http://localhost:8080/#espalda`.

## Regenerar datos del protocolo

Si actualizas la fuente HTML del protocolo:

```bash
node scripts/extract-protocol.mjs
```

Por defecto lee `/cursor/stores/bot/protocolo_espalda_unificado.html`. También puedes pasar otra ruta:

```bash
node scripts/extract-protocol.mjs ruta/al/protocolo_espalda.html
```

## Despliegue

GitHub Actions (`.github/workflows/deploy-pages.yml`) publica la raíz del repositorio en **GitHub Pages** al hacer push a `main`. En el repositorio deben estar activadas Pages con origen **GitHub Actions**.

## Fuentes

- Examen de anatomía · Biobienestar Quiromasaje (diciembre 2026)
- Trucos de memoria del esqueleto y aparato locomotor
- Protocolo de espalda · orden del manual (pp. 8–9)

Uso personal.
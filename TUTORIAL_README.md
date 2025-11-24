# Tutorial Interactivo con Video

Esta es una aplicación de tutorial interactivo que reproduce un video por partes y hace preguntas al usuario.

## 📋 Características

- ✅ Reproducción de video segmentado
- ✅ Preguntas interactivas después de cada segmento
- ✅ Validación de respuestas (Correcto/Incorrecto)
- ✅ Barra de progreso
- ✅ Mensajes de retroalimentación
- ✅ Capacidad de reiniciar el tutorial

## 🚀 Configuración

### 1. Configurar el video

Edita el archivo `.env.local` y reemplaza la URL del video con tu enlace:

```env
NEXT_PUBLIC_VIDEO_URL=https://tu-dominio.com/ruta/al/video.mp4
```

### 2. Configurar los segmentos del video

Edita el archivo `data/tutorial.json` con los tiempos y preguntas de tu video:

```json
{
  "videoSegments": [
    {
      "id": 1,
      "startTime": 0,
      "endTime": 10,
      "question": "Tu pregunta aquí",
      "correctAnswer": "correcto"
    }
  ]
}
```

**Propiedades:**
- `id`: Identificador único del segmento
- `startTime`: Tiempo de inicio en segundos
- `endTime`: Tiempo de fin en segundos
- `question`: Pregunta que se mostrará al finalizar el segmento
- `correctAnswer`: Siempre debe ser "correcto" (el usuario debe responder correctamente para avanzar)

## 🎯 Flujo de la aplicación

1. **Inicio**: Se muestra un botón "Comenzar"
2. **Reproducción**: El video se reproduce desde el `startTime` hasta el `endTime` del segmento actual
3. **Pregunta**: Al finalizar el segmento, se muestra la pregunta con dos botones: "Correcto" e "Incorrecto"
4. **Validación**:
   - Si la respuesta es correcta → Pasa al siguiente segmento
   - Si la respuesta es incorrecta → Muestra mensaje de error y permite reintentar
5. **Finalización**: Al completar todos los segmentos, se muestra "¡Capacitación Finalizada!" con opción de reiniciar

## 🎮 Uso

1. Inicia el servidor de desarrollo:
```bash
npm run dev
```

2. Abre tu navegador en `http://localhost:3000/tutorial`

3. Haz clic en "Comenzar" para iniciar el tutorial

## 📁 Estructura de archivos

```
propuesta-1/
├── .env.local              # Configuración del URL del video
├── data/
│   └── tutorial.json       # Datos de los segmentos y preguntas
└── app/
    └── tutorial/
        └── page.tsx        # Componente principal del tutorial
```

## 🎨 Personalización

Puedes personalizar los colores, textos y estilos editando el componente en `app/tutorial/page.tsx`. La aplicación usa Tailwind CSS para los estilos.

## 📝 Notas

- El video debe estar accesible públicamente o servido desde tu dominio
- Los tiempos en `tutorial.json` deben estar en segundos
- Asegúrate de que los segmentos no se solapen
- La respuesta correcta siempre debe ser "correcto" en el JSON actual

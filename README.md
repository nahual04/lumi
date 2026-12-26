# LUMI

PWA de rutinas diarias para niñas y niños con TDA. Lumi, una luciérnaga, acompaña, motiva y celebra.
Sin cuentas ni servidor: todo se guarda en el teléfono.

## Usarla en la computadora

```bash
npm start
```

Abre http://localhost:4173. No hay nada que instalar. Pruebas: `npm test`.

## Ponerla en un celular

Sube el contenido de `public/` a cualquier hosting de archivos con **HTTPS** (Cloudflare Pages, GitHub Pages, Netlify). Funciona también dentro de una subcarpeta. Después instálala:

- **Android:** menú de Chrome > Instalar app.
- **iPhone:** Safari > Compartir > Agregar a inicio.

Una vez abierta la primera vez, funciona sin internet.

## Avisos

- **LUMI cerrada o teléfono bloqueado:** la app crea un archivo `LUMI.ics` con una alarma al empezar el día y otra en cada actividad. Se agrega al calendario del teléfono, que es quien suena.
- **LUMI abierta:** avisa la propia app.

El calendario no se actualiza solo. Si cambian los horarios, hay que pasar las alarmas otra vez desde Perfil > Ajustes. Conviene guardarlas en un calendario aparte llamado "LUMI" y borrarlo antes de actualizar. Las alarmas suenan aunque la actividad ya esté hecha.

## Horarios

- Una actividad puede tener un horario distinto cada día de la semana. Sin fechas, se repite sin límite.
- En el calendario, arrastrar una actividad cambia solo ese día. Las demás se recorren, conservan su duración y los descansos entre ellas. Lo ya hecho no se mueve.

## Datos

Actividades, fotos, puntos y premios viven en IndexedDB, en ese teléfono. Si se borra la app o los datos del navegador, se pierden, salvo que haya una copia.

Perfil > Ajustes > **Guardar copia** crea un archivo `LUMI-copia-FECHA.json` con todo, fotos incluidas. Se recupera ahí mismo o desde la bienvenida en un teléfono nuevo, y reemplaza lo que haya. El archivo no está cifrado: contiene el nombre, las fotos y la rutina del niño. Las alarmas del calendario se pasan aparte.

## Reglas del juego (`public/js/core.js`)

- Actividad: 10 puntos, +5 a tiempo. Día completo: +20. Logro: +15.
- Cofres: 10, 40 y 80 puntos. Se abre uno por grupo; los grupos sin abrir se guardan.
- Aparecen al terminar todo, o al final del día si se hizo al menos una actividad.
- Racha: cuenta cada día con al menos una actividad. Los días sin plan no la rompen.

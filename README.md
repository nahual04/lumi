# LUMI

PWA de rutinas diarias para niñas y niños con TDA. Lumi, una luciérnaga, acompaña, motiva y celebra.
Sin cuentas ni servidor: todo se guarda en el teléfono.

## Usarla en la computadora

```bash
npm start
```

Abre http://localhost:4173. No hay nada que instalar. Pruebas: `npm test`.

## Personaje

Hay 20 personajes (animales, niñas y niños, un robot y un unicornio) en `public/js/hero.js`. Cada nivel tiene su propia pose y animación; después del nivel 8 se repiten con corona. La foto es opcional y no reemplaza al personaje.

## Ponerla en un celular

Sube el contenido de `public/` a cualquier hosting de archivos con **HTTPS** (Cloudflare Pages, GitHub Pages, Netlify). Funciona también dentro de una subcarpeta. Después instálala:

- **Android:** menú de Chrome > Instalar app.
- **iPhone:** Safari > Compartir > Agregar a inicio.

Una vez abierta la primera vez, funciona sin internet.

## Avisos

LUMI avisa al empezar el día y en cada actividad mientras la app esté abierta. Con la app cerrada no suena nada: para eso haría falta un servidor.

## Horarios

- Una actividad puede tener un horario distinto cada día de la semana. Sin fechas, se repite sin límite.
- Editar una actividad desde Hoy o desde un día del calendario cambia solo ese día. Desde "Mis actividades" cambia en todos.
- En el calendario, arrastrar una actividad cambia solo ese día. Las demás se recorren, conservan su duración y los descansos entre ellas. Lo ya hecho no se mueve.

## Datos

Actividades, fotos, puntos y premios viven en IndexedDB, en ese teléfono. Si se borra la app o los datos del navegador, se pierden, salvo que haya una copia.

Perfil > Ajustes > **Guardar copia** crea un archivo `LUMI-copia-FECHA.json` con todo, fotos incluidas. Se recupera ahí mismo o desde la bienvenida en un teléfono nuevo, y reemplaza lo que haya. El archivo no está cifrado: contiene el nombre, las fotos y la rutina del niño.

## Reglas del juego (`public/js/core.js`)

- Actividad: 10 puntos, +5 a tiempo. Día completo: +20. Logro: +15.
- Cofres: 10, 40 y 80 puntos. Se abre uno por grupo; los grupos sin abrir se guardan.
- Aparecen al terminar todo, o al final del día si se hizo al menos una actividad.
- Racha: cuenta cada día con al menos una actividad. Los días sin plan no la rompen.

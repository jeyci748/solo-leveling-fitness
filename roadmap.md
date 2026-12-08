# Roadmap FitPro (estilo Solo Leveling)

Reserva de progreso: se actualiza mientras trabajo.

- [ ] Pasar la app subida (fitproia-web-main) a este proyecto y mostrarla en /
- [x] Imágenes anime (17 creadas en public/anime) para rutinas y círculos de categorías (hombre y mujer)
- [ ] Rachas: más medallas y trofeos con diseño fino (bronce/plata/oro, progreso)
- [ ] Recordatorios fuera de la app: horario de entrenamiento + calendario del teléfono
- [~] Coach más duro (lógica lista, falta pantalla) (Normal / Duro / Monarca) + ejercicios de misión con instrucciones
- [ ] Modo mujer: textos, objetivo perder grasa, zonas (cintura, piernas, brazos, espalda, rostro, todo)
- [ ] Registro: peso ideal / sobrepeso con barra rojo-amarillo-verde, cintura, IMC sencillo
- [~] Quitar abreviaturas (Sistema, Gym, Rango listos) que no se entienden
- [ ] Informe -> Registro estilo Solo Leveling, quitar lo repetido (mapa del cuerpo y rangos)
- [ ] Script de Python para Termux + ZIP del proyecto actualizado

## Reserva técnica
- Código de la app en src/fitpro (body.ts, coach.ts, medals.ts, reminders.ts, data.ts listos). Falta App.tsx + estilos extra + ruta /.

## Pedido nuevo (30 nov): Entrenamiento Pro
- [ ] Revisar fitproia-web-main_5.zip (lo que hizo Claude Code)
- [ ] Rutinas personalizadas (ejercicios, series, reps, peso) + descanso con sonido/vibración
- [ ] Récords personales por ejercicio, gráfico de peso (recharts), historial (fecha, duración, calorías), 1RM
- [ ] Animaciones al subir de nivel / completar misión; barras de peso y cintura más modernas
- [ ] Coach que cambia de tono según tu progreso
- [ ] Script de Python para Termux con los cambios

## Pedido nuevo (8 dic)
- [ ] Coach con muchísimos más diálogos
- [ ] Racha: se pierde tras 3 días sin ejercicio
- [ ] Calendario menstrual en Rachas (modo mujer)
- [ ] Script Python para Termux con todo

## Reserva (8 dic, 21:17)
- Jey Ci en Termux: su carpeta del proyecto es `~/fitproia-web` (no `fitproia-web-main`). El `cp` falló por eso. Ya le pasé los comandos con el nombre correcto y la alternativa `~/storage/shared/Download`.

## Reserva (8 dic, 21:21)
- El script terminó correctamente en `~/fitproia-web` y creó la copia de seguridad. Jey Ci está mirando la vista previa de Lovable; debe abrir la copia del teléfono con `npm run dev` y `http://localhost:8080`. Los cambios de Termux no se sincronizan solos con Lovable.

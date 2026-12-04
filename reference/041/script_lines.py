# 041 «Флешку выдёргивают без «извлечь». Файлы выживут?» — Как это работает, пт 04.12.2026 («делал так все, а зря»).
# Стиль: проверка мифа на глазах — маскот копирует фото на флешку, выдёргивает её без «безопасного извлечения», ответ — в конце.
# Источник (сверено 04.12.2026): Microsoft Learn «Manage default media removal policy» (Applies to Windows 11, Windows 10; обновл. 18.08.2025):
#   «Beginning in Windows 10 version 1809, the default policy is Quick removal. In earlier versions of Windows, the default policy was Better performance.»
#   Quick removal: «You can remove the device without using the Safely Remove Hardware process. However, to do this, Windows can't cache disk
#   write operations. This can degrade system performance.» Better performance: «Windows can cache write operations to the external device…
#   you must use the Safely Remove Hardware process… If you remove or disconnect the device without following the safe removal instructions,
#   you risk losing data.»
# Вердикт: БАЙТ (страшилка «выдернешь без извлечения — файлы пропадут» для нынешних Windows 10 и 11 по умолчанию неверна).
LINES = [
 ("hook", "2|Два клика на «извлечь»~—|«извлечь»; и только потом вынимаешь флешку.", 0.1),
 ("h2",   "А если выдернуть~—|выдернуть; файлы пропадут?", 0.12),
 ("e1",   "Проверяем: копирую фото, жду конца копирования.", 0.1),
 ("e2",   "Выдёргиваю. Без всякого «извлечь».", 0.3),
 ("w0",   "Результат~—|Результат; в конце. А откуда страх?", 0.12),
 ("w1",   "Раньше Windows|виндоус не спешила писать на флешку.", 0.08),
 ("w2",   "Она складывала файлы в карман~—|карман; в память компьютера,", 0.06),
 ("w3",   "и дописывала потом.", 0.1),
 ("w4",   "Выдернул раньше времени~—|времени; всё, что в кармане, пропало.", 0.15),
 ("w5",   "Отсюда и привычка жать «извлечь».", 0.3),
 ("n1",   "Но в Windows|виндоус 10|десять и 11|одиннадцать по умолчанию «быстрое удаление».", 0.1),
 ("n2",   "Файл пишется сразу на флешку, карман пустой.", 0.1),
 ("n3",   "Цена~—|Цена; запись чуть медленнее.", 0.15),
 ("r1",   "Вставляю флешку… Все фото на месте!", 0.15),
 ("v1",   "Страшилка про извлечение~—|извлечение; байт.", 0.12),
 ("v2",   "Только дождись конца копирования", 0.06),
 ("v3",   "и не включай в настройках «оптимальную производительность».", 0.3),
 ("ask",  "А ты жмёшь «извлечь»?", 0.0),
]

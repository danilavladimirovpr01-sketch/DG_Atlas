'use client';

import { useState, useRef } from 'react';
import { ArrowLeft, Eye, ClipboardCheck, Check, ChevronRight } from 'lucide-react';
import Link from 'next/link';

/* ═══════════════════════════════════════════════════════════════
   8 воронок Bitrix24 — этапы строительства
   ═══════════════════════════════════════════════════════════════ */

const CHECKLIST_STAGES = [
  { number: 1, title: 'Проектирование АР/КР', short: 'АР/КР' },
  { number: 2, title: 'Стройка ОБЩ', short: 'ОБЩ' },
  { number: 3, title: 'Дизайн проект', short: 'Дизайн' },
  { number: 4, title: 'Инженерный проект', short: 'ИНЖ пр.' },
  { number: 5, title: 'Стройка ИНЖ', short: 'С. ИНЖ' },
  { number: 6, title: 'Стройка ОТД', short: 'С. ОТД' },
  { number: 7, title: 'Стройка фасад', short: 'Фасад' },
  { number: 8, title: 'Ландшафт', short: 'Ландш.' },
];

interface CheckItem {
  id: string;
  title: string;
  description: string;
  category: 'attention' | 'acceptance';
}

const STAGE_CHECKLISTS: Record<number, CheckItem[]> = {
  1: [
    { id: '1-1', title: 'Комплектность проекта', description: 'АР (архитектурные решения) + КР (конструктивные решения) — оба раздела должны быть в наличии', category: 'attention' },
    { id: '1-2', title: 'Соответствие техническому заданию', description: 'Планировка, этажность, площади помещений, количество комнат — всё совпадает с ТЗ', category: 'attention' },
    { id: '1-3', title: 'Конструктивные узлы', description: 'Узлы фундамента, стен, перекрытий, кровли — все проработаны и имеют детальные чертежи', category: 'attention' },
    { id: '1-4', title: 'Спецификации материалов', description: 'Указаны марки бетона, класс арматуры, тип газоблока, утеплитель и их объёмы', category: 'attention' },
    { id: '1-5', title: 'Разрезы и фасады', description: 'Есть поэтажные планы, разрезы здания, фасады со всех сторон', category: 'attention' },
    { id: '1-6', title: 'Привязка к участку', description: 'Посадка дома на участке с учётом красных линий, отступов и ориентации по сторонам света', category: 'attention' },
    { id: '1-7', title: 'Расчёт нагрузок', description: 'Выполнен расчёт нагрузок на фундамент, перекрытия и несущие стены', category: 'attention' },
    { id: '1-8', title: 'Узлы примыканий', description: 'Проработаны узлы примыкания кровли к стенам, оконных и дверных проёмов, балконов', category: 'attention' },
    { id: '1-9', title: 'Принять архитектурный раздел (АР)', description: 'Планировки, фасады, разрезы проверены и утверждены', category: 'acceptance' },
    { id: '1-10', title: 'Принять конструктивный раздел (КР)', description: 'Фундамент, перекрытия, стропильная система — расчёты и чертежи приняты', category: 'acceptance' },
  ],
  2: [
    { id: '2-1', title: 'Разметка и земляные работы', description: 'Котлован/траншея вырыты по проекту, оси дома разбиты правильно', category: 'attention' },
    { id: '2-2', title: 'Подушка под фундамент', description: 'Песчано-гравийная подушка утрамбована послойно, толщина по проекту', category: 'attention' },
    { id: '2-3', title: 'Опалубка', description: 'Опалубка выставлена по уровню, без щелей, укреплена от распирания', category: 'attention' },
    { id: '2-4', title: 'Армирование фундамента', description: 'Диаметр арматуры, шаг вязки, нахлёст и защитный слой бетона соответствуют проекту', category: 'attention' },
    { id: '2-5', title: 'Заливка бетона', description: 'Марка бетона по проекту, заливка без перерывов, вибрирование выполнено', category: 'attention' },
    { id: '2-6', title: 'Гидроизоляция фундамента', description: 'Вертикальная и горизонтальная гидроизоляция без разрывов', category: 'attention' },
    { id: '2-7', title: 'Геометрия фундамента', description: 'Диагонали, уровень, отклонения от осей — всё в допусках', category: 'attention' },
    { id: '2-8', title: 'Марка газоблока', description: 'Материал стен соответствует спецификации (D400/D500), сертификаты на партию', category: 'attention' },
    { id: '2-9', title: 'Кладка первого ряда', description: 'Уложен на цементный раствор по уровню, отклонения не более 2 мм', category: 'attention' },
    { id: '2-10', title: 'Толщина и заполнение швов', description: 'Клеевой шов 1–3 мм, полностью заполнен, без пустот', category: 'attention' },
    { id: '2-11', title: 'Вертикальность стен', description: 'Отклонение от вертикали не более 3 мм на 1 метр', category: 'attention' },
    { id: '2-12', title: 'Перемычки над проёмами', description: 'Установлены с правильным опиранием (не менее 250 мм), усилены при необходимости', category: 'attention' },
    { id: '2-13', title: 'Армирование кладки', description: 'Армопояс под перекрытие, армирование каждого 4-го ряда, подоконные зоны', category: 'attention' },
    { id: '2-14', title: 'Перекрытия', description: 'Плиты/балки уложены по проекту, опирание достаточное, заливка монолитных участков', category: 'attention' },
    { id: '2-15', title: 'Стропильная система', description: 'Сечение, шаг, крепление стропил и мауэрлата по проекту', category: 'attention' },
    { id: '2-16', title: 'Кровельный пирог', description: 'Пароизоляция, утеплитель, гидроизоляция, контробрешётка, обрешётка — всё по порядку', category: 'attention' },
    { id: '2-17', title: 'Кровельное покрытие', description: 'Без повреждений, крепёж по инструкции, примыкания герметичны', category: 'attention' },
    { id: '2-18', title: 'Водосточная система', description: 'Желоба и трубы с правильным уклоном, соединения герметичны', category: 'attention' },
    { id: '2-19', title: 'Окна и входная дверь', description: 'Установлены по уровню, монтажные швы запенены, пароизоляция изнутри, гидроизоляция снаружи', category: 'attention' },
    { id: '2-20', title: 'Принять фундамент', description: 'Фундамент соответствует проекту, гидроизоляция выполнена, готов к возведению стен', category: 'acceptance' },
    { id: '2-21', title: 'Принять коробку дома', description: 'Стены возведены, перекрытия уложены, проёмы сформированы', category: 'acceptance' },
    { id: '2-22', title: 'Принять крышу', description: 'Стропильная система, кровля и водостоки смонтированы', category: 'acceptance' },
    { id: '2-23', title: 'Принять тёплый контур', description: 'Дом закрыт: фундамент, стены, крыша, окна, дверь — защита от осадков обеспечена', category: 'acceptance' },
  ],
  3: [
    { id: '3-1', title: 'Обмерный план', description: 'Обмеры помещений выполнены, совпадают с фактическими размерами дома', category: 'attention' },
    { id: '3-2', title: 'Планировочные решения', description: 'Расстановка мебели, зонирование, эргономика проходов (не менее 80 см)', category: 'attention' },
    { id: '3-3', title: 'Стилистическое решение', description: 'Определён стиль интерьера, цветовая палитра, мудборд согласован', category: 'attention' },
    { id: '3-4', title: 'Развёртки стен', description: 'Для каждого помещения есть развёртки с указанием материалов и размеров', category: 'attention' },
    { id: '3-5', title: 'Раскладка плитки', description: 'Санузлы, кухня — подрезка минимальна, рисунок симметричен, подрезка не менее 1/2 плитки', category: 'attention' },
    { id: '3-6', title: 'План электроточек', description: 'Розетки, выключатели, выводы освещения — расположение совпадает с вашими потребностями', category: 'attention' },
    { id: '3-7', title: 'План освещения', description: 'Сценарии освещения (основное, акцентное, декоративное), привязка выключателей', category: 'attention' },
    { id: '3-8', title: 'План потолков', description: 'Тип потолка в каждом помещении, высоты, ниши под подсветку', category: 'attention' },
    { id: '3-9', title: 'Спецификация материалов', description: 'Конкретные артикулы: плитка, краска, обои, напольные покрытия, двери', category: 'attention' },
    { id: '3-10', title: 'Спецификация мебели и сантехники', description: 'Артикулы мебели, сантехники, смесителей с размерами и ценами', category: 'attention' },
    { id: '3-11', title: '3D-визуализации', description: 'Фотореалистичные визуализации ключевых помещений для согласования', category: 'attention' },
    { id: '3-12', title: 'Принять планировочные решения', description: 'Расстановка мебели и зонирование утверждены', category: 'acceptance' },
    { id: '3-13', title: 'Принять дизайн-проект полностью', description: 'Все разделы проверены, замечания устранены, проект готов к реализации', category: 'acceptance' },
  ],
  4: [
    { id: '4-1', title: 'Проект отопления', description: 'Расчёт теплопотерь, схема разводки, мощность котла, тёплые полы', category: 'attention' },
    { id: '4-2', title: 'Спецификация отопительного оборудования', description: 'Модель котла, радиаторы, коллекторы, насосы — с артикулами и ценами', category: 'attention' },
    { id: '4-3', title: 'Проект электрики', description: 'Однолинейная схема, сечение кабелей, номиналы автоматов, УЗО, контур заземления', category: 'attention' },
    { id: '4-4', title: 'Расчёт электрической мощности', description: 'Суммарная мощность потребителей, запас на будущее, ввод в дом', category: 'attention' },
    { id: '4-5', title: 'Проект водоснабжения', description: 'Схема разводки ХВС/ГВС, диаметры труб, точки подключения, бойлер/рециркуляция', category: 'attention' },
    { id: '4-6', title: 'Проект канализации', description: 'Уклоны труб, диаметры, вентиляция стояков, септик/ЛОС', category: 'attention' },
    { id: '4-7', title: 'Проект вентиляции', description: 'Приточно-вытяжная система, рекуперация (если есть), сечение каналов', category: 'attention' },
    { id: '4-8', title: 'Проект кондиционирования', description: 'Расположение внутренних и наружных блоков, трассы, дренаж', category: 'attention' },
    { id: '4-9', title: 'Слаботочные системы', description: 'Интернет, ТВ, видеонаблюдение, домофон, умный дом — разводка и оборудование', category: 'attention' },
    { id: '4-10', title: 'Принять проект отопления и ВК', description: 'Отопление, водоснабжение, канализация — расчёты и схемы согласованы', category: 'acceptance' },
    { id: '4-11', title: 'Принять проект электрики и слаботочки', description: 'Электрика, освещение, слаботочные системы — проект утверждён', category: 'acceptance' },
    { id: '4-12', title: 'Принять проект вентиляции и кондиционирования', description: 'Вентиляция и кондиционирование — расчёты и схемы приняты', category: 'acceptance' },
  ],
  5: [
    { id: '5-1', title: 'Разводка отопления', description: 'Трубы проложены по проекту, тёплые полы без повреждений, коллекторы установлены', category: 'attention' },
    { id: '5-2', title: 'Опрессовка отопления', description: 'Давление держится, протечек нет, акт опрессовки подписан', category: 'attention' },
    { id: '5-3', title: 'Монтаж котельной', description: 'Котёл, бойлер, насосы установлены по проекту, обвязка выполнена', category: 'attention' },
    { id: '5-4', title: 'Электромонтаж — кабели', description: 'Кабели проложены по проекту, в гофре/кабель-канале, маркировка выполнена', category: 'attention' },
    { id: '5-5', title: 'Электрощит', description: 'Щиток собран, автоматы подписаны, УЗО установлены, заземление выполнено', category: 'attention' },
    { id: '5-6', title: 'Водоснабжение', description: 'Трубы ХВС/ГВС смонтированы, опрессованы, коллекторы установлены', category: 'attention' },
    { id: '5-7', title: 'Канализация', description: 'Трубы с правильными уклонами, стыки герметичны, ревизии установлены', category: 'attention' },
    { id: '5-8', title: 'Вентиляция', description: 'Каналы установлены, решётки на местах, рекуператор смонтирован', category: 'attention' },
    { id: '5-9', title: 'Кондиционирование', description: 'Трассы проложены, блоки установлены, дренаж выведен', category: 'attention' },
    { id: '5-10', title: 'Слаботочные системы', description: 'Интернет, ТВ-кабели, видеонаблюдение, домофон — всё разведено по проекту', category: 'attention' },
    { id: '5-11', title: 'Тёплые полы — проверка зон', description: 'Каждый контур промаркирован, длины соответствуют расчёту, нет заломов', category: 'attention' },
    { id: '5-12', title: 'Принять отопление', description: 'Система опрессована, котельная готова, тёплые полы проверены', category: 'acceptance' },
    { id: '5-13', title: 'Принять электрику', description: 'Кабели проложены, щиток собран, заземление работает', category: 'acceptance' },
    { id: '5-14', title: 'Принять водоснабжение и канализацию', description: 'Трубы смонтированы и опрессованы, канализация герметична', category: 'acceptance' },
    { id: '5-15', title: 'Принять вентиляцию и кондиционирование', description: 'Все системы установлены и проверены', category: 'acceptance' },
  ],
  6: [
    { id: '6-1', title: 'Выравнивание стен (штукатурка)', description: 'Штукатурка ровная, маяки извлечены, углы 90°, отклонения не более 1 мм/м', category: 'attention' },
    { id: '6-2', title: 'Стяжка пола', description: 'Ровность по уровню, без трещин, деформационные швы нарезаны', category: 'attention' },
    { id: '6-3', title: 'Гидроизоляция мокрых зон', description: 'Санузлы, ванные — гидроизоляция на пол и стены (минимум 20 см от пола)', category: 'attention' },
    { id: '6-4', title: 'Укладка плитки', description: 'Ровность, заполнение швов, подрезка не менее 1/2 плитки, без пустот под плиткой', category: 'attention' },
    { id: '6-5', title: 'Напольные покрытия', description: 'Ламинат/паркет уложен с правильным зазором, без скрипов, пороги установлены', category: 'attention' },
    { id: '6-6', title: 'Покраска стен', description: 'Равномерный цвет, без потёков, полос и следов валика, минимум 2 слоя', category: 'attention' },
    { id: '6-7', title: 'Обои / декоративное покрытие', description: 'Без пузырей, стыки незаметны, рисунок совпадает', category: 'attention' },
    { id: '6-8', title: 'Потолки', description: 'Натяжные/ГКЛ — ровные, без провисов, подсветка работает, люки ревизии на месте', category: 'attention' },
    { id: '6-9', title: 'Межкомнатные двери', description: 'Открываются плавно, замки работают, наличники ровные, зазоры одинаковые', category: 'attention' },
    { id: '6-10', title: 'Сантехника', description: 'Смесители, унитазы, ванна/душевая кабина установлены, нет протечек, слив работает', category: 'attention' },
    { id: '6-11', title: 'Розетки и выключатели', description: 'Рамки установлены, всё работает, высоты соответствуют проекту', category: 'attention' },
    { id: '6-12', title: 'Освещение', description: 'Все светильники установлены, сценарии работают, диммеры настроены', category: 'attention' },
    { id: '6-13', title: 'Принять черновую отделку', description: 'Штукатурка, стяжка, гидроизоляция — готовы к чистовой', category: 'acceptance' },
    { id: '6-14', title: 'Принять чистовую отделку', description: 'Полы, стены, потолки — финишные покрытия нанесены', category: 'acceptance' },
    { id: '6-15', title: 'Принять сантехнику и электрику', description: 'Приборы установлены, всё работает без протечек и замыканий', category: 'acceptance' },
  ],
  7: [
    { id: '7-1', title: 'Утепление фасада', description: 'Утеплитель уложен без зазоров, дюбели-грибки на месте, толщина по проекту', category: 'attention' },
    { id: '7-2', title: 'Базовый армирующий слой', description: 'Стеклосетка утоплена в клей, перехлёст не менее 10 см, углы усилены', category: 'attention' },
    { id: '7-3', title: 'Штукатурка фасада', description: 'Покрытие ровное, без трещин, цвет однородный, фактура равномерная', category: 'attention' },
    { id: '7-4', title: 'Облицовка (если предусмотрена)', description: 'Клинкер/камень уложен ровно, швы расшиты, крепление надёжное', category: 'attention' },
    { id: '7-5', title: 'Цоколь', description: 'Отделка выполнена, гидроизоляция на месте, отлив цоколя установлен', category: 'attention' },
    { id: '7-6', title: 'Отмостка', description: 'Ширина не менее 1 м, уклон от дома 3–5%, без трещин, утеплена', category: 'attention' },
    { id: '7-7', title: 'Водостоки и отливы', description: 'Желоба, трубы, отливы на окнах — установлены, вода отводится от фасада', category: 'attention' },
    { id: '7-8', title: 'Софиты и подшивка свесов', description: 'Свесы кровли подшиты, вентиляционные решётки установлены', category: 'attention' },
    { id: '7-9', title: 'Входная группа', description: 'Крыльцо, козырёк, перила — выполнены по проекту, безопасны', category: 'attention' },
    { id: '7-10', title: 'Принять утепление и базу', description: 'Утепление, армирующий слой — готовы к декоративной штукатурке', category: 'acceptance' },
    { id: '7-11', title: 'Принять фасад полностью', description: 'Штукатурка/облицовка, цоколь, водостоки, входная группа — всё завершено', category: 'acceptance' },
  ],
  8: [
    { id: '8-1', title: 'Планировка участка', description: 'Дорожки, площадки, зоны отдыха, парковка — соответствуют проекту', category: 'attention' },
    { id: '8-2', title: 'Дренажная система', description: 'Дрены уложены с правильным уклоном, колодцы установлены, отвод воды работает', category: 'attention' },
    { id: '8-3', title: 'Ливневая канализация', description: 'Дождеприёмники под водостоками, трубы с уклоном, вода уходит', category: 'attention' },
    { id: '8-4', title: 'Мощение и дорожки', description: 'Плитка/брусчатка уложена ровно, с уклоном для стока воды, бордюры установлены', category: 'attention' },
    { id: '8-5', title: 'Забор и ворота', description: 'Забор установлен по границам участка, ворота и калитка работают, автоматика настроена', category: 'attention' },
    { id: '8-6', title: 'Газон', description: 'Подготовка грунта, посев/рулонный газон, полив обеспечен', category: 'attention' },
    { id: '8-7', title: 'Посадка деревьев и кустарников', description: 'Высажены по плану, опоры для крупномеров, приствольные круги оформлены', category: 'attention' },
    { id: '8-8', title: 'Система полива', description: 'Автополив смонтирован, зоны настроены, контроллер работает', category: 'attention' },
    { id: '8-9', title: 'Наружное освещение', description: 'Фонари, подсветка дорожек, фасадное освещение — всё работает, кабели скрыты', category: 'attention' },
    { id: '8-10', title: 'Малые архитектурные формы', description: 'Беседка, барбекю, качели, декор — установлены по проекту', category: 'attention' },
    { id: '8-11', title: 'Принять дренаж и ливнёвку', description: 'Водоотведение работает, вода не застаивается на участке', category: 'acceptance' },
    { id: '8-12', title: 'Принять мощение и забор', description: 'Дорожки, площадки, забор — всё на месте и функционирует', category: 'acceptance' },
    { id: '8-13', title: 'Принять озеленение', description: 'Газон, деревья, кустарники, полив — всё высажено и работает', category: 'acceptance' },
    { id: '8-14', title: 'Принять ландшафт полностью', description: 'Участок благоустроен, все работы завершены, готов к жизни', category: 'acceptance' },
  ],
};

export default function ChecklistView() {
  const [selectedStage, setSelectedStage] = useState(1);
  const [responses, setResponses] = useState<Record<string, boolean>>({});
  const [expandedItem, setExpandedItem] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const items = STAGE_CHECKLISTS[selectedStage] || [];
  const attentionItems = items.filter((i) => i.category === 'attention');
  const acceptanceItems = items.filter((i) => i.category === 'acceptance');
  const currentStage = CHECKLIST_STAGES.find((s) => s.number === selectedStage)!;

  const checkedAttention = attentionItems.filter((i) => responses[i.id]).length;
  const checkedAcceptance = acceptanceItems.filter((i) => responses[i.id]).length;
  const checkedCount = checkedAttention + checkedAcceptance;
  const totalItems = items.length;

  const handleToggle = (itemId: string) => {
    setResponses((prev) => ({ ...prev, [itemId]: !prev[itemId] }));
  };

  return (
    <div className="min-h-screen bg-black px-4 py-6">
      {/* ═══ Header ═══ */}
      <div className="flex items-center gap-3 mb-6">
        <Link
          href="/tma"
          className="w-10 h-10 flex items-center justify-center rounded-full bg-[#1a1a1a] border border-white/[0.08] hover:bg-[#222] transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-white" />
        </Link>
        <div>
          <h1 className="text-xl font-bold text-white tracking-tight">Чек-листы</h1>
          <p className="text-[#666] text-sm font-light">
            {currentStage.title} — этап {currentStage.number} из {CHECKLIST_STAGES.length}
          </p>
        </div>
      </div>

      {/* ═══ Summary card ═══ */}
      <div
        className="rounded-[24px] bg-[#0d0d0d] border border-white/[0.08] p-5 mb-6"
        style={{ boxShadow: '0 8px 30px rgba(0,0,0,0.4)' }}
      >
        <div className="flex items-center gap-5">
          {/* Circular progress */}
          <div className="relative w-20 h-20 shrink-0">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 80 80">
              <circle cx="40" cy="40" r="34" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="5" />
              <circle
                cx="40" cy="40" r="34" fill="none"
                stroke="#FF9800"
                strokeWidth="5"
                strokeLinecap="round"
                strokeDasharray={2 * Math.PI * 34}
                strokeDashoffset={2 * Math.PI * 34 - (totalItems > 0 ? (checkedCount / totalItems) : 0) * 2 * Math.PI * 34}
                className="transition-all duration-700"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-white text-lg font-bold">{checkedCount}/{totalItems}</span>
            </div>
          </div>

          {/* Stats */}
          <div className="flex-1 space-y-2.5">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#FF9800]/10 flex items-center justify-center">
                <Eye className="w-4 h-4 text-[#FF9800]" />
              </div>
              <div>
                <p className="text-white text-sm font-semibold">{checkedAttention} из {attentionItems.length}</p>
                <p className="text-[#666] text-[11px] font-light">проверено</p>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#4cd964]/10 flex items-center justify-center">
                <ClipboardCheck className="w-4 h-4 text-[#4cd964]" />
              </div>
              <div>
                <p className="text-white text-sm font-semibold">{checkedAcceptance} из {acceptanceItems.length}</p>
                <p className="text-[#666] text-[11px] font-light">принято</p>
              </div>
            </div>
          </div>
        </div>

        {/* Progress bar */}
        <div className="mt-4">
          <div className="h-[5px] bg-white/[0.06] rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: `${totalItems > 0 ? (checkedCount / totalItems) * 100 : 0}%`,
                background: 'linear-gradient(90deg, #FF9800 0%, #FFB74D 100%)',
              }}
            />
          </div>
        </div>
      </div>

      {/* ═══ Stage selector — horizontal scroll ═══ */}
      <div
        ref={scrollRef}
        className="flex gap-2 overflow-x-auto pb-4 mb-6 scrollbar-hide"
        style={{ WebkitOverflowScrolling: 'touch' }}
      >
        {CHECKLIST_STAGES.map((stage) => {
          const isActive = selectedStage === stage.number;
          return (
            <button
              key={stage.number}
              onClick={() => {
                setSelectedStage(stage.number);
                setExpandedItem(null);
              }}
              className={`shrink-0 flex items-center gap-2 h-10 pl-1 pr-4 rounded-full transition-colors ${
                isActive
                  ? 'bg-white'
                  : 'bg-[#1a1a1a] border border-white/[0.08] hover:bg-[#222]'
              }`}
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                isActive ? 'bg-black text-white' : 'bg-white/[0.06] text-[#666]'
              }`}>
                {stage.number}
              </div>
              <span className={`text-xs font-medium whitespace-nowrap ${
                isActive ? 'text-black' : 'text-[#888]'
              }`}>
                {stage.short}
              </span>
            </button>
          );
        })}
      </div>

      {/* ═══ Attention items — expandable cards ═══ */}
      {attentionItems.length > 0 && (
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-3 px-1">
            <Eye className="w-4 h-4 text-[#FF9800]" />
            <h2 className="text-[#999] text-[11px] font-semibold uppercase tracking-wider">На что обратить внимание</h2>
          </div>
          <div className="space-y-2">
            {attentionItems.map((item, i) => {
              const isChecked = !!responses[item.id];
              const isExpanded = expandedItem === item.id;
              return (
                <div
                  key={item.id}
                  className={`rounded-[16px] px-4 py-3.5 transition-all ${
                    isChecked
                      ? 'bg-[#FF9800]/[0.06] border border-[#FF9800]/15'
                      : 'bg-[#0d0d0d] border border-white/[0.06]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => handleToggle(item.id)}
                      className={`shrink-0 w-7 h-7 rounded-lg flex items-center justify-center transition-all ${
                        isChecked
                          ? 'bg-[#FF9800]'
                          : 'bg-[#FF9800]/10'
                      }`}
                      style={isChecked ? { boxShadow: '0 0 10px rgba(255,152,0,0.3)' } : undefined}
                    >
                      {isChecked ? (
                        <Check className="w-4 h-4 text-black" strokeWidth={3} />
                      ) : (
                        <span className="text-[#FF9800] text-[11px] font-bold">{i + 1}</span>
                      )}
                    </button>
                    <button
                      onClick={() => setExpandedItem(isExpanded ? null : item.id)}
                      className="flex-1 text-left flex items-center gap-2"
                    >
                      <h3 className={`text-[14px] font-medium flex-1 transition-colors ${
                        isChecked ? 'text-[#FF9800]' : 'text-white'
                      }`}>{item.title}</h3>
                      <ChevronRight className={`w-4 h-4 text-[#555] transition-transform shrink-0 ${isExpanded ? 'rotate-90' : ''}`} />
                    </button>
                  </div>
                  {isExpanded && (
                    <p className="text-[#888] text-[13px] leading-relaxed mt-2.5 ml-10">
                      {item.description}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ═══ Acceptance items — interactive checkboxes ═══ */}
      {acceptanceItems.length > 0 && (
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-3 px-1">
            <ClipboardCheck className="w-4 h-4 text-[#4cd964]" />
            <h2 className="text-[#999] text-[11px] font-semibold uppercase tracking-wider">Приёмка</h2>
          </div>
          <div className="space-y-2">
            {acceptanceItems.map((item) => {
              const isChecked = !!responses[item.id];
              return (
                <button
                  key={item.id}
                  onClick={() => handleToggle(item.id)}
                  className={`w-full text-left rounded-[16px] px-4 py-4 transition-all active:scale-[0.98] ${
                    isChecked
                      ? 'bg-[#4cd964]/[0.08] border border-[#4cd964]/20'
                      : 'bg-[#0d0d0d] border border-white/[0.06]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`shrink-0 w-7 h-7 rounded-lg flex items-center justify-center transition-all ${
                        isChecked
                          ? 'bg-[#4cd964]'
                          : 'border-2 border-white/[0.15]'
                      }`}
                      style={isChecked ? { boxShadow: '0 0 12px rgba(76,217,100,0.3)' } : undefined}
                    >
                      {isChecked && <Check className="w-4 h-4 text-black" strokeWidth={3} />}
                    </div>
                    <div className="flex-1">
                      <h3 className={`text-[14px] font-medium transition-colors ${
                        isChecked ? 'text-[#4cd964]' : 'text-white'
                      }`}>
                        {item.title}
                      </h3>
                      <p className="text-[#666] text-[12px] mt-0.5">{item.description}</p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

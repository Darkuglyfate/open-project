import { ContactDock, Motion } from "./Controls";
import { PortfolioCards } from "./PortfolioCards";

function Artists() {
  return (
<section className="scene introArtists" id="studio">
<div className="copyStudio">
<div className="overline">
<span lang="ru">О студии</span>
<span lang="en">The studio</span>
</div>
<h2>
<span lang="ru">Рисуем<br />на стенах<br />с <em>1999 года</em>
</span>
<span lang="en">Painting<br />murals<br />since <em>1999</em>
</span>
</h2>
<p>
<span lang="ru">Мы — Илья Соколов и Артур Гультяев, художники и основатели студии ARTALYANS. Создаём авторские росписи интерьеров и фасадов. Композицию и масштаб рисунка подбираем с учётом архитектуры и освещения. При переносе эскиза на стену сохраняем пропорции, чёткость линий и тонкие переходы цвета.</span>
<span lang="en">We’re Ilya Sokolov and Artur Gultyaev, the artists who founded ARTALYANS. We create original murals for interiors and facades. The architecture and lighting of each space guide the scale and composition of our work. On the wall, we preserve the proportions, crisp lines, and subtle color transitions of the original design.</span>
</p>
<p>
<span lang="ru">Иногда для всей работы хватает одного фломастера. А на промышленных объектах счёт идёт на десятки тысяч квадратных метров. Среди наших заказчиков есть и семьи, и крупные компании, в том числе «ЛУКОЙЛ».</span>
<span lang="en">Sometimes one felt-tip pen is enough for the entire drawing. At industrial sites, the murals can cover tens of thousands of square meters. Our clients include families and major companies such as LUKOIL.</span>
</p>
<p>
<span lang="ru">Большую часть росписей мы делаем вдвоём. Вы с самого начала общаетесь с теми, кто будет рисовать. Мы лично отвечаем за качество и сдаём работу в срок.</span>
<span lang="en">The two of us paint most of the murals ourselves. You talk to the artists from the start. We take personal responsibility for the quality of our work and deliver on time.</span>
</p>
</div>
<div className="suspension">
<div className="hanger paper" data-kind="0" data-person="0">
<div className="joint">
<div className="webbing">
<span>
<span aria-hidden="true" className="studioEmblem" />
<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ARTALYANS" viewBox="0 0 670 166" fill="currentColor" fillRule="evenodd">
<g transform="translate(0 0) scale(1 1)">
<path transform="translate(0 0)" d="M0 80V22Q0 0 23 0H93V80H62V57H31V80ZM31 37H62V20H38Q31 20 31 27Z" />
<path transform="translate(99 0)" d="M0 80V0H69Q94 0 94 22V28Q94 41 80 43Q94 45 94 60V80H63V62Q63 54 54 54H31V80ZM31 35H55Q63 35 63 28V26Q63 19 55 19H31Z" />
<path transform="translate(202 0)" d="M0 0H92V23H62V80H30V23H0Z" />
</g>
<g transform="translate(99 86) scale(1 1)">
<path transform="translate(0 0)" d="M0 80V22Q0 0 23 0H93V80H62V57H31V80ZM31 37H62V20H38Q31 20 31 27Z" />
<path transform="translate(99 0)" d="M0 0H31V58H78V80H0Z" />
<path transform="translate(171 0)" d="M0 0H34L50 28L66 0H100L65 51V80H34V51Z" />
<path transform="translate(274 0)" d="M0 80V22Q0 0 23 0H93V80H62V57H31V80ZM31 37H62V20H38Q31 20 31 27Z" />
<path transform="translate(373 0)" d="M0 80V0H34L68 41V0H98V80H65L30 38V80Z" />
<path transform="translate(477 0)" d="M0 55H31V56Q31 62 39 62H56Q63 62 63 57Q63 52 55 51L25 48Q1 46 1 26V22Q1 0 25 0H68Q93 0 93 23V25H62Q62 18 54 18H39Q32 18 32 23Q32 28 40 29L70 32Q94 34 94 54V59Q94 80 70 80H25Q0 80 0 57Z" />
</g>
</svg>
<span aria-hidden="true" className="studioEmblem" />
<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ARTALYANS" viewBox="0 0 670 166" fill="currentColor" fillRule="evenodd">
<g transform="translate(0 0) scale(1 1)">
<path transform="translate(0 0)" d="M0 80V22Q0 0 23 0H93V80H62V57H31V80ZM31 37H62V20H38Q31 20 31 27Z" />
<path transform="translate(99 0)" d="M0 80V0H69Q94 0 94 22V28Q94 41 80 43Q94 45 94 60V80H63V62Q63 54 54 54H31V80ZM31 35H55Q63 35 63 28V26Q63 19 55 19H31Z" />
<path transform="translate(202 0)" d="M0 0H92V23H62V80H30V23H0Z" />
</g>
<g transform="translate(99 86) scale(1 1)">
<path transform="translate(0 0)" d="M0 80V22Q0 0 23 0H93V80H62V57H31V80ZM31 37H62V20H38Q31 20 31 27Z" />
<path transform="translate(99 0)" d="M0 0H31V58H78V80H0Z" />
<path transform="translate(171 0)" d="M0 0H34L50 28L66 0H100L65 51V80H34V51Z" />
<path transform="translate(274 0)" d="M0 80V22Q0 0 23 0H93V80H62V57H31V80ZM31 37H62V20H38Q31 20 31 27Z" />
<path transform="translate(373 0)" d="M0 80V0H34L68 41V0H98V80H65L30 38V80Z" />
<path transform="translate(477 0)" d="M0 55H31V56Q31 62 39 62H56Q63 62 63 57Q63 52 55 51L25 48Q1 46 1 26V22Q1 0 25 0H68Q93 0 93 23V25H62Q62 18 54 18H39Q32 18 32 23Q32 28 40 29L70 32Q94 34 94 54V59Q94 80 70 80H25Q0 80 0 57Z" />
</g>
</svg>
<span aria-hidden="true" className="studioEmblem" />
<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ARTALYANS" viewBox="0 0 670 166" fill="currentColor" fillRule="evenodd">
<g transform="translate(0 0) scale(1 1)">
<path transform="translate(0 0)" d="M0 80V22Q0 0 23 0H93V80H62V57H31V80ZM31 37H62V20H38Q31 20 31 27Z" />
<path transform="translate(99 0)" d="M0 80V0H69Q94 0 94 22V28Q94 41 80 43Q94 45 94 60V80H63V62Q63 54 54 54H31V80ZM31 35H55Q63 35 63 28V26Q63 19 55 19H31Z" />
<path transform="translate(202 0)" d="M0 0H92V23H62V80H30V23H0Z" />
</g>
<g transform="translate(99 86) scale(1 1)">
<path transform="translate(0 0)" d="M0 80V22Q0 0 23 0H93V80H62V57H31V80ZM31 37H62V20H38Q31 20 31 27Z" />
<path transform="translate(99 0)" d="M0 0H31V58H78V80H0Z" />
<path transform="translate(171 0)" d="M0 0H34L50 28L66 0H100L65 51V80H34V51Z" />
<path transform="translate(274 0)" d="M0 80V22Q0 0 23 0H93V80H62V57H31V80ZM31 37H62V20H38Q31 20 31 27Z" />
<path transform="translate(373 0)" d="M0 80V0H34L68 41V0H98V80H65L30 38V80Z" />
<path transform="translate(477 0)" d="M0 55H31V56Q31 62 39 62H56Q63 62 63 57Q63 52 55 51L25 48Q1 46 1 26V22Q1 0 25 0H68Q93 0 93 23V25H62Q62 18 54 18H39Q32 18 32 23Q32 28 40 29L70 32Q94 34 94 54V59Q94 80 70 80H25Q0 80 0 57Z" />
</g>
</svg>
<span aria-hidden="true" className="studioEmblem" />
<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ARTALYANS" viewBox="0 0 670 166" fill="currentColor" fillRule="evenodd">
<g transform="translate(0 0) scale(1 1)">
<path transform="translate(0 0)" d="M0 80V22Q0 0 23 0H93V80H62V57H31V80ZM31 37H62V20H38Q31 20 31 27Z" />
<path transform="translate(99 0)" d="M0 80V0H69Q94 0 94 22V28Q94 41 80 43Q94 45 94 60V80H63V62Q63 54 54 54H31V80ZM31 35H55Q63 35 63 28V26Q63 19 55 19H31Z" />
<path transform="translate(202 0)" d="M0 0H92V23H62V80H30V23H0Z" />
</g>
<g transform="translate(99 86) scale(1 1)">
<path transform="translate(0 0)" d="M0 80V22Q0 0 23 0H93V80H62V57H31V80ZM31 37H62V20H38Q31 20 31 27Z" />
<path transform="translate(99 0)" d="M0 0H31V58H78V80H0Z" />
<path transform="translate(171 0)" d="M0 0H34L50 28L66 0H100L65 51V80H34V51Z" />
<path transform="translate(274 0)" d="M0 80V22Q0 0 23 0H93V80H62V57H31V80ZM31 37H62V20H38Q31 20 31 27Z" />
<path transform="translate(373 0)" d="M0 80V0H34L68 41V0H98V80H65L30 38V80Z" />
<path transform="translate(477 0)" d="M0 55H31V56Q31 62 39 62H56Q63 62 63 57Q63 52 55 51L25 48Q1 46 1 26V22Q1 0 25 0H68Q93 0 93 23V25H62Q62 18 54 18H39Q32 18 32 23Q32 28 40 29L70 32Q94 34 94 54V59Q94 80 70 80H25Q0 80 0 57Z" />
</g>
</svg>
</span>
</div>
<svg className="hardware" viewBox="0 0 80 114" aria-hidden="true">
<defs>
<linearGradient id="metal-artist0">
<stop stopColor="#54565a" />
<stop offset=".13" stopColor="#fcfaf1" />
<stop offset=".34" stopColor="#94908a" />
<stop offset=".57" stopColor="#fffcf5" />
<stop offset=".84" stopColor="#79776f" />
<stop offset="1" stopColor="#d0cfc5" />
</linearGradient>
</defs>
<g stroke="#484440" strokeWidth="1.1" fill="url(#metal-artist0)">
<rect x="11" y="12" width="58" height="28" rx="8" />
<rect x="33" y="38" width="14" height="18" rx="4" />
<rect x="26" y="47" width="28" height="9" rx="3" />
<path d="M37 53C12 66 8 103 33 109Q56 114 60 92L50 90C47 108 22 101 27 82Q29 73 42 65Q51 72 51 84L59 82Q58 62 44 53Z" />
<rect x="49" y="71" width="11" height="23" rx="3" transform="rotate(-13 55 82)" />
</g>
<path d="M18 22H62V30H18Z" fill="#382e25" />
<path d="M17 37H63M32 52h15" stroke="#fff9ed" strokeOpacity=".8" />
</svg>
<div className="tie" />
<div className="bob">
<button className="pass" type="button" aria-pressed="false" aria-label="Перевернуть бейдж · Илья">
<span className="face">
<span className="idTop">
<span className="stripMark">
<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ARTALYANS" viewBox="0 0 670 166" fill="currentColor" fillRule="evenodd">
<g transform="translate(0 0) scale(1 1)">
<path transform="translate(0 0)" d="M0 80V22Q0 0 23 0H93V80H62V57H31V80ZM31 37H62V20H38Q31 20 31 27Z" />
<path transform="translate(99 0)" d="M0 80V0H69Q94 0 94 22V28Q94 41 80 43Q94 45 94 60V80H63V62Q63 54 54 54H31V80ZM31 35H55Q63 35 63 28V26Q63 19 55 19H31Z" />
<path transform="translate(202 0)" d="M0 0H92V23H62V80H30V23H0Z" />
</g>
<g transform="translate(99 86) scale(1 1)">
<path transform="translate(0 0)" d="M0 80V22Q0 0 23 0H93V80H62V57H31V80ZM31 37H62V20H38Q31 20 31 27Z" />
<path transform="translate(99 0)" d="M0 0H31V58H78V80H0Z" />
<path transform="translate(171 0)" d="M0 0H34L50 28L66 0H100L65 51V80H34V51Z" />
<path transform="translate(274 0)" d="M0 80V22Q0 0 23 0H93V80H62V57H31V80ZM31 37H62V20H38Q31 20 31 27Z" />
<path transform="translate(373 0)" d="M0 80V0H34L68 41V0H98V80H65L30 38V80Z" />
<path transform="translate(477 0)" d="M0 55H31V56Q31 62 39 62H56Q63 62 63 57Q63 52 55 51L25 48Q1 46 1 26V22Q1 0 25 0H68Q93 0 93 23V25H62Q62 18 54 18H39Q32 18 32 23Q32 28 40 29L70 32Q94 34 94 54V59Q94 80 70 80H25Q0 80 0 57Z" />
</g>
</svg>
</span>
<span>01</span>
</span>
<span className="portrait">
<img loading="lazy" alt="Илья Соколов" className="artistPortrait" width="2560" height="1690" draggable="false" style={{"objectPosition":"56% 50%"} as React.CSSProperties} src="/artalyans/photos/portrait1.png" />
</span>
<span className="badgeFoot">
<span className="role">
<span lang="ru">Илья</span>
<span lang="en">Ilya</span>
</span>
<span aria-hidden="true" className="studioEmblem" />
</span>
<span className="shinePrint" />
</span>
<span className="reverse" aria-hidden="true">
<span className="rearBrand">
<span className="stripMark">
<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ARTALYANS" viewBox="0 0 670 166" fill="currentColor" fillRule="evenodd">
<g transform="translate(0 0) scale(1 1)">
<path transform="translate(0 0)" d="M0 80V22Q0 0 23 0H93V80H62V57H31V80ZM31 37H62V20H38Q31 20 31 27Z" />
<path transform="translate(99 0)" d="M0 80V0H69Q94 0 94 22V28Q94 41 80 43Q94 45 94 60V80H63V62Q63 54 54 54H31V80ZM31 35H55Q63 35 63 28V26Q63 19 55 19H31Z" />
<path transform="translate(202 0)" d="M0 0H92V23H62V80H30V23H0Z" />
</g>
<g transform="translate(99 86) scale(1 1)">
<path transform="translate(0 0)" d="M0 80V22Q0 0 23 0H93V80H62V57H31V80ZM31 37H62V20H38Q31 20 31 27Z" />
<path transform="translate(99 0)" d="M0 0H31V58H78V80H0Z" />
<path transform="translate(171 0)" d="M0 0H34L50 28L66 0H100L65 51V80H34V51Z" />
<path transform="translate(274 0)" d="M0 80V22Q0 0 23 0H93V80H62V57H31V80ZM31 37H62V20H38Q31 20 31 27Z" />
<path transform="translate(373 0)" d="M0 80V0H34L68 41V0H98V80H65L30 38V80Z" />
<path transform="translate(477 0)" d="M0 55H31V56Q31 62 39 62H56Q63 62 63 57Q63 52 55 51L25 48Q1 46 1 26V22Q1 0 25 0H68Q93 0 93 23V25H62Q62 18 54 18H39Q32 18 32 23Q32 28 40 29L70 32Q94 34 94 54V59Q94 80 70 80H25Q0 80 0 57Z" />
</g>
</svg>
</span>
<span aria-hidden="true" className="studioEmblem" />
</span>
<b>
<span lang="ru">Илья<br />Соколов</span>
<span lang="en">Ilya<br />Sokolov</span>
</b>
<span className="byline">
<span lang="ru">Dark · Художник</span>
<span lang="en">Dark · Artist</span>
</span>
<span className="bio">
<span lang="ru">Придумал «Картины на спине». Выставлялся в России и в Париже.</span>
<span lang="en">He created the series “Paintings on My Back.” His work has been shown in Russia and Paris.</span>
</span>
<svg className="study" viewBox="0 0 244 78" aria-hidden="true" fill="currentColor">
<g opacity="0.44">
<path d="M5 64v-8h8l6-8h19l4-5h11v13h10v-6h13v-8h14l4-6h6l6 7h3v-6h4v25ZM147 61V45h14l4-5h10v-3h26v7h7v6h12l7 6h8v8Z" />
<path d="M171 40a13 10 0 0 1 26 0ZM183 33h1.3V20H183zm1.2-12c4.3-2.5 6 2 10-.4V26c-4.1 2.4-5.8-2.1-10 .2Z" />
<path d="M173 47v-3q1 -3.2 2 0v3ZM178 47v-3q1 -3.2 2 0v3ZM183 47v-3q1 -3.2 2 0v3ZM188 47v-3q1 -3.2 2 0v3ZM193 47v-3q1 -3.2 2 0v3Z" fill="#A12616" />
<g transform="translate(42 31) scale(0.6)">
<g transform="translate(0 0) scale(1)">
<path d="M-.45.3h.9v1.5h1.4v.9H.45V5h-.9V2.7h-1.4v-.9h1.4Z" />
</g>
<path d="M0 4c-1.8 4.7-8.8 5-9 11.6-.15 3.2 1.6 5.2 3.3 6.4H5.7c1.7-1.2 3.45-3.2 3.3-6.4C8.8 9 1.8 8.7 0 4Z" />
<path d="M-6 23H6v3h-1v16H-5V26h-1Z" />
<path d="M-1 35v-5q1-3 2 0v5Z" fill="#A12616" />
</g>
<g transform="translate(53 21) scale(0.85)">
<g transform="translate(0 0) scale(1)">
<path d="M-.45.3h.9v1.5h1.4v.9H.45V5h-.9V2.7h-1.4v-.9h1.4Z" />
</g>
<path d="M0 4c-1.8 4.7-8.8 5-9 11.6-.15 3.2 1.6 5.2 3.3 6.4H5.7c1.7-1.2 3.45-3.2 3.3-6.4C8.8 9 1.8 8.7 0 4Z" />
<path d="M-6 23H6v3h-1v16H-5V26h-1Z" />
<path d="M-1 35v-5q1-3 2 0v5Z" fill="#A12616" />
</g>
<g transform="translate(64 31) scale(0.6)">
<g transform="translate(0 0) scale(1)">
<path d="M-.45.3h.9v1.5h1.4v.9H.45V5h-.9V2.7h-1.4v-.9h1.4Z" />
</g>
<path d="M0 4c-1.8 4.7-8.8 5-9 11.6-.15 3.2 1.6 5.2 3.3 6.4H5.7c1.7-1.2 3.45-3.2 3.3-6.4C8.8 9 1.8 8.7 0 4Z" />
<path d="M-6 23H6v3h-1v16H-5V26h-1Z" />
<path d="M-1 35v-5q1-3 2 0v5Z" fill="#A12616" />
</g>
<g transform="translate(76 15) scale(1)">
<g transform="translate(0 0) scale(0.68)">
<g transform="translate(0 0) scale(1)">
<path d="M-.45.3h.9v1.5h1.4v.9H.45V5h-.9V2.7h-1.4v-.9h1.4Z" />
</g>
<path d="M0 4c-1.8 4.7-8.8 5-9 11.6-.15 3.2 1.6 5.2 3.3 6.4H5.7c1.7-1.2 3.45-3.2 3.3-6.4C8.8 9 1.8 8.7 0 4Z" />
<path d="M-6 23H6v3h-1v16H-5V26h-1Z" />
<path d="M-1 35v-5q1-3 2 0v5Z" fill="#A12616" />
</g>
<path d="M-5 16h10v8l1 1v6l1 1v11H-7V32l1-1v-6l1-1Z" />
<path d="M-3.9 22.8v-3.8q0.9 -2.8800000000000003 1.8 0v3.8ZM-0.8999999999999999 22.8v-3.8q0.9 -2.8800000000000003 1.8 0v3.8ZM2.1 22.8v-3.8q0.9 -2.8800000000000003 1.8 0v3.8Z" fill="#A12616" />
<path d="M-4.5 30.5v-3q1 -3.2 2 0v3ZM-1 30.5v-3q1 -3.2 2 0v3ZM2.5 30.5v-3q1 -3.2 2 0v3Z" fill="#A12616" />
<path d="M-6 24h12v1H-6ZM-6 32h12v1H-6Z" fill="#A12616" />
</g>
<g transform="translate(95 25) scale(0.48)">
<g transform="translate(0 0) scale(1)">
<path d="M-.45.3h.9v1.5h1.4v.9H.45V5h-.9V2.7h-1.4v-.9h1.4Z" />
</g>
<path d="M0 4c-1.8 4.7-8.8 5-9 11.6-.15 3.2 1.6 5.2 3.3 6.4H5.7c1.7-1.2 3.45-3.2 3.3-6.4C8.8 9 1.8 8.7 0 4Z" />
<path d="M-6 23H6v3h-1v16H-5V26h-1Z" />
<path d="M-1 35v-5q1-3 2 0v5Z" fill="#A12616" />
</g>
<g transform="translate(106 28) scale(0.44)">
<g transform="translate(0 0) scale(1)">
<path d="M-.45.3h.9v1.5h1.4v.9H.45V5h-.9V2.7h-1.4v-.9h1.4Z" />
</g>
<path d="M0 4c-1.8 4.7-8.8 5-9 11.6-.15 3.2 1.6 5.2 3.3 6.4H5.7c1.7-1.2 3.45-3.2 3.3-6.4C8.8 9 1.8 8.7 0 4Z" />
<path d="M-6 23H6v3h-1v16H-5V26h-1Z" />
<path d="M-1 35v-5q1-3 2 0v5Z" fill="#A12616" />
</g>
<path d="M86 46V34l4-7 4 7v12Z" />
<circle cx="13" cy="58" r="4" />
<circle cx="33" cy="54" r="6" />
<circle cx="69" cy="53" r="8" />
<circle cx="154" cy="53" r="7" />
<circle cx="200" cy="51" r="5" />
<circle cx="226" cy="55" r="6" />
<circle cx="237" cy="60" r="4" />
</g>
<g transform="translate(32 26) scale(0.76)">
<path d="M-6 0Q-3-.4 0 1.7 2-1.5 6-1.8 2-.3.4 3.3h-.7Q-2.7.7-6 0Z" />
</g>
<g transform="translate(21 31) scale(0.49)">
<path d="M-6 0Q-3-.4 0 1.7 2-1.5 6-1.8 2-.3.4 3.3h-.7Q-2.7.7-6 0Z" />
</g>
<g transform="translate(171 13) scale(0.67)">
<path d="M-6 0Q-3-.4 0 1.7 2-1.5 6-1.8 2-.3.4 3.3h-.7Q-2.7.7-6 0Z" />
</g>
<g transform="translate(4 57.3) scale(1)">
<g transform="skewY(-2.14)">
<path d="M0 2H115V15.597253735161932L0 11.299999999999997Z" />
<g transform="translate(0 0) scale(1)">
<path d="M0 3v-6l1.9 1.5L3.8-3v6Z" />
</g>
<g transform="translate(5 0) scale(1)">
<path d="M0 3v-6l1.9 1.5L3.8-3v6Z" />
</g>
<g transform="translate(10 0) scale(1)">
<path d="M0 3v-6l1.9 1.5L3.8-3v6Z" />
</g>
<g transform="translate(15 0) scale(1)">
<path d="M0 3v-6l1.9 1.5L3.8-3v6Z" />
</g>
<g transform="translate(20 0) scale(1)">
<path d="M0 3v-6l1.9 1.5L3.8-3v6Z" />
</g>
<g transform="translate(25 0) scale(1)">
<path d="M0 3v-6l1.9 1.5L3.8-3v6Z" />
</g>
<g transform="translate(30 0) scale(1)">
<path d="M0 3v-6l1.9 1.5L3.8-3v6Z" />
</g>
<g transform="translate(35 0) scale(1)">
<path d="M0 3v-6l1.9 1.5L3.8-3v6Z" />
</g>
<g transform="translate(40 0) scale(1)">
<path d="M0 3v-6l1.9 1.5L3.8-3v6Z" />
</g>
<g transform="translate(45 0) scale(1)">
<path d="M0 3v-6l1.9 1.5L3.8-3v6Z" />
</g>
<g transform="translate(50 0) scale(1)">
<path d="M0 3v-6l1.9 1.5L3.8-3v6Z" />
</g>
<g transform="translate(55 0) scale(1)">
<path d="M0 3v-6l1.9 1.5L3.8-3v6Z" />
</g>
<g transform="translate(60 0) scale(1)">
<path d="M0 3v-6l1.9 1.5L3.8-3v6Z" />
</g>
<g transform="translate(65 0) scale(1)">
<path d="M0 3v-6l1.9 1.5L3.8-3v6Z" />
</g>
<g transform="translate(70 0) scale(1)">
<path d="M0 3v-6l1.9 1.5L3.8-3v6Z" />
</g>
<g transform="translate(75 0) scale(1)">
<path d="M0 3v-6l1.9 1.5L3.8-3v6Z" />
</g>
<g transform="translate(80 0) scale(1)">
<path d="M0 3v-6l1.9 1.5L3.8-3v6Z" />
</g>
<g transform="translate(85 0) scale(1)">
<path d="M0 3v-6l1.9 1.5L3.8-3v6Z" />
</g>
<g transform="translate(90 0) scale(1)">
<path d="M0 3v-6l1.9 1.5L3.8-3v6Z" />
</g>
<g transform="translate(95 0) scale(1)">
<path d="M0 3v-6l1.9 1.5L3.8-3v6Z" />
</g>
<g transform="translate(100 0) scale(1)">
<path d="M0 3v-6l1.9 1.5L3.8-3v6Z" />
</g>
<g transform="translate(105 0) scale(1)">
<path d="M0 3v-6l1.9 1.5L3.8-3v6Z" />
</g>
<g transform="translate(110 0) scale(1)">
<path d="M0 3v-6l1.9 1.5L3.8-3v6Z" />
</g>
<path d="M0 4h115v1.15H0Z" fill="#A12616" />
<g transform="translate(7 0) scale(1)">
<path d="M0 9.7V7.5l.9-1 1 1v2.2Z" fill="#A12616" />
</g>
<g transform="translate(22 0) scale(1)">
<path d="M0 9.7V7.5l.9-1 1 1v2.2Z" fill="#A12616" />
</g>
<g transform="translate(37 0) scale(1)">
<path d="M0 9.7V7.5l.9-1 1 1v2.2Z" fill="#A12616" />
</g>
<g transform="translate(52 0) scale(1)">
<path d="M0 9.7V7.5l.9-1 1 1v2.2Z" fill="#A12616" />
</g>
<g transform="translate(67 0) scale(1)">
<path d="M0 9.7V7.5l.9-1 1 1v2.2Z" fill="#A12616" />
</g>
<g transform="translate(82 0) scale(1)">
<path d="M0 9.7V7.5l.9-1 1 1v2.2Z" fill="#A12616" />
</g>
<g transform="translate(97 0) scale(1)">
<path d="M0 9.7V7.5l.9-1 1 1v2.2Z" fill="#A12616" />
</g>
</g>
</g>
<g transform="translate(141 53) scale(1)">
<g transform="skewY(2.45)">
<path d="M0 2H100V11.321335216891288L0 15.599999999999994Z" />
<g transform="translate(0 0) scale(1)">
<path d="M0 3v-6l1.9 1.5L3.8-3v6Z" />
</g>
<g transform="translate(5 0) scale(1)">
<path d="M0 3v-6l1.9 1.5L3.8-3v6Z" />
</g>
<g transform="translate(10 0) scale(1)">
<path d="M0 3v-6l1.9 1.5L3.8-3v6Z" />
</g>
<g transform="translate(15 0) scale(1)">
<path d="M0 3v-6l1.9 1.5L3.8-3v6Z" />
</g>
<g transform="translate(20 0) scale(1)">
<path d="M0 3v-6l1.9 1.5L3.8-3v6Z" />
</g>
<g transform="translate(25 0) scale(1)">
<path d="M0 3v-6l1.9 1.5L3.8-3v6Z" />
</g>
<g transform="translate(30 0) scale(1)">
<path d="M0 3v-6l1.9 1.5L3.8-3v6Z" />
</g>
<g transform="translate(35 0) scale(1)">
<path d="M0 3v-6l1.9 1.5L3.8-3v6Z" />
</g>
<g transform="translate(40 0) scale(1)">
<path d="M0 3v-6l1.9 1.5L3.8-3v6Z" />
</g>
<g transform="translate(45 0) scale(1)">
<path d="M0 3v-6l1.9 1.5L3.8-3v6Z" />
</g>
<g transform="translate(50 0) scale(1)">
<path d="M0 3v-6l1.9 1.5L3.8-3v6Z" />
</g>
<g transform="translate(55 0) scale(1)">
<path d="M0 3v-6l1.9 1.5L3.8-3v6Z" />
</g>
<g transform="translate(60 0) scale(1)">
<path d="M0 3v-6l1.9 1.5L3.8-3v6Z" />
</g>
<g transform="translate(65 0) scale(1)">
<path d="M0 3v-6l1.9 1.5L3.8-3v6Z" />
</g>
<g transform="translate(70 0) scale(1)">
<path d="M0 3v-6l1.9 1.5L3.8-3v6Z" />
</g>
<g transform="translate(75 0) scale(1)">
<path d="M0 3v-6l1.9 1.5L3.8-3v6Z" />
</g>
<g transform="translate(80 0) scale(1)">
<path d="M0 3v-6l1.9 1.5L3.8-3v6Z" />
</g>
<g transform="translate(85 0) scale(1)">
<path d="M0 3v-6l1.9 1.5L3.8-3v6Z" />
</g>
<g transform="translate(90 0) scale(1)">
<path d="M0 3v-6l1.9 1.5L3.8-3v6Z" />
</g>
<g transform="translate(95 0) scale(1)">
<path d="M0 3v-6l1.9 1.5L3.8-3v6Z" />
</g>
<path d="M0 4h100v1.15H0Z" fill="#A12616" />
<g transform="translate(7 0) scale(1)">
<path d="M0 9.7V7.5l.9-1 1 1v2.2Z" fill="#A12616" />
</g>
<g transform="translate(22 0) scale(1)">
<path d="M0 9.7V7.5l.9-1 1 1v2.2Z" fill="#A12616" />
</g>
<g transform="translate(37 0) scale(1)">
<path d="M0 9.7V7.5l.9-1 1 1v2.2Z" fill="#A12616" />
</g>
<g transform="translate(52 0) scale(1)">
<path d="M0 9.7V7.5l.9-1 1 1v2.2Z" fill="#A12616" />
</g>
<g transform="translate(67 0) scale(1)">
<path d="M0 9.7V7.5l.9-1 1 1v2.2Z" fill="#A12616" />
</g>
<g transform="translate(82 0) scale(1)">
<path d="M0 9.7V7.5l.9-1 1 1v2.2Z" fill="#A12616" />
</g>
</g>
</g>
<g transform="translate(23 32) scale(0.85)">
<path d="M-.5 0h1v4l6 16H4.6v3.5l4.4 6H7V33H6V42H-6V33h-1v-3.5h-2l4.4-6V20h-1.9l6-16Z" />
<path d="M.5 0h7L1 3H.5Z" fill="#A12616" />
<path d="M.3.8 6 2 .3 3.4Z" />
<path d="M-3.6 23.5v-1.9q0.8 -2.5600000000000005 1.6 0v1.9ZM-0.8000000000000003 23.5v-1.9q0.8 -2.5600000000000005 1.6 0v1.9ZM1.9999999999999996 23.5v-1.9q0.8 -2.5600000000000005 1.6 0v1.9Z" fill="#A12616" />
<path d="M-7 30H7v1.3H-7ZM-1 42v-6q1-3 2 0v6Z" fill="#A12616" />
</g>
<g transform="translate(214 28) scale(0.94)">
<path d="M-.5 0h1v4l6 16H4.6v3.5l4.4 6H7V33H6V42H-6V33h-1v-3.5h-2l4.4-6V20h-1.9l6-16Z" />
<path d="M.5 0h7L1 3H.5Z" fill="#A12616" />
<path d="M.3.8 6 2 .3 3.4Z" />
<path d="M-3.6 23.5v-1.9q0.8 -2.5600000000000005 1.6 0v1.9ZM-0.8000000000000003 23.5v-1.9q0.8 -2.5600000000000005 1.6 0v1.9ZM1.9999999999999996 23.5v-1.9q0.8 -2.5600000000000005 1.6 0v1.9Z" fill="#A12616" />
<path d="M-7 30H7v1.3H-7ZM-1 42v-6q1-3 2 0v6Z" fill="#A12616" />
</g>
<g transform="translate(130 0.6) scale(1)">
<path d="M0 0 1.1 3.1 4.5 3.2 1.8 5.2 2.8 8.3 0 6.4-2.8 8.3-1.8 5.2-4.5 3.2-1.1 3.1Z" />
<path d="M-.5 6h1v4l6.3 13.7H5.6V28l1.4 2h-14l1.4-2v-4.3h-1.2L-.5 10Z" />
<path d="M-.4 13 .3 13 .8 21H-.8Z" fill="#A12616" />
<path d="M-4.1 28.5v-3.8q1 -3.2 2 0v3.8ZM-0.9999999999999996 28.5v-3.8q1 -3.2 2 0v3.8ZM2.1000000000000005 28.5v-3.8q1 -3.2 2 0v3.8Z" fill="#A12616" />
<path d="M-10 34v-4l1-4.5 1.1 4.5 2-2 2 2 1.9-2 2 2 2-2 1.9 2 2-2 2 2 1.1-4.5 1 4.5v4H9V48l2.8 1.5V53H11v15H-11V53h-.8v-3.5L-9 48V34Z" />
<path d="M-9.2 31H9.2v1.35H-9.2ZM-9.5 47.6h19v1.25h-19ZM-11.8 51.8h23.6V53h-23.6Z" fill="#A12616" />
<circle cx="0" cy="39.9" r="6.6" fill="#A12616" />
<circle cx="0" cy="39.9" r="5.25" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray=".65 2.10" />
<path d="M-2.7 38.3 0 40 2.6 37" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
<circle cx="0" cy="40" r="0.87" />
<path d="M-4.4 68v-6.2C-4.4 59-2.5 57.4 0 55c2.5 2.4 4.4 4 4.4 6.8V68ZM-8.6 63v-7h1.8v7ZM6.8 63v-7h1.8v7Z" fill="#A12616" />
</g>
<path d="M1 68H243L235 70H9Z" />
<g opacity="0.6">
<path d="M29 72H83L53 73ZM93 72H200L134 73.5ZM209 72h17l-13 1Z" />
</g>
</svg>
</span>
</button>
<span className="hole" />
</div>
</div>
</div>
<div className="hanger paper" data-kind="0" data-person="1" hidden>
<div className="joint">
<div className="webbing">
<span>
<span aria-hidden="true" className="studioEmblem" />
<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ARTALYANS" viewBox="0 0 670 166" fill="currentColor" fillRule="evenodd">
<g transform="translate(0 0) scale(1 1)">
<path transform="translate(0 0)" d="M0 80V22Q0 0 23 0H93V80H62V57H31V80ZM31 37H62V20H38Q31 20 31 27Z" />
<path transform="translate(99 0)" d="M0 80V0H69Q94 0 94 22V28Q94 41 80 43Q94 45 94 60V80H63V62Q63 54 54 54H31V80ZM31 35H55Q63 35 63 28V26Q63 19 55 19H31Z" />
<path transform="translate(202 0)" d="M0 0H92V23H62V80H30V23H0Z" />
</g>
<g transform="translate(99 86) scale(1 1)">
<path transform="translate(0 0)" d="M0 80V22Q0 0 23 0H93V80H62V57H31V80ZM31 37H62V20H38Q31 20 31 27Z" />
<path transform="translate(99 0)" d="M0 0H31V58H78V80H0Z" />
<path transform="translate(171 0)" d="M0 0H34L50 28L66 0H100L65 51V80H34V51Z" />
<path transform="translate(274 0)" d="M0 80V22Q0 0 23 0H93V80H62V57H31V80ZM31 37H62V20H38Q31 20 31 27Z" />
<path transform="translate(373 0)" d="M0 80V0H34L68 41V0H98V80H65L30 38V80Z" />
<path transform="translate(477 0)" d="M0 55H31V56Q31 62 39 62H56Q63 62 63 57Q63 52 55 51L25 48Q1 46 1 26V22Q1 0 25 0H68Q93 0 93 23V25H62Q62 18 54 18H39Q32 18 32 23Q32 28 40 29L70 32Q94 34 94 54V59Q94 80 70 80H25Q0 80 0 57Z" />
</g>
</svg>
<span aria-hidden="true" className="studioEmblem" />
<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ARTALYANS" viewBox="0 0 670 166" fill="currentColor" fillRule="evenodd">
<g transform="translate(0 0) scale(1 1)">
<path transform="translate(0 0)" d="M0 80V22Q0 0 23 0H93V80H62V57H31V80ZM31 37H62V20H38Q31 20 31 27Z" />
<path transform="translate(99 0)" d="M0 80V0H69Q94 0 94 22V28Q94 41 80 43Q94 45 94 60V80H63V62Q63 54 54 54H31V80ZM31 35H55Q63 35 63 28V26Q63 19 55 19H31Z" />
<path transform="translate(202 0)" d="M0 0H92V23H62V80H30V23H0Z" />
</g>
<g transform="translate(99 86) scale(1 1)">
<path transform="translate(0 0)" d="M0 80V22Q0 0 23 0H93V80H62V57H31V80ZM31 37H62V20H38Q31 20 31 27Z" />
<path transform="translate(99 0)" d="M0 0H31V58H78V80H0Z" />
<path transform="translate(171 0)" d="M0 0H34L50 28L66 0H100L65 51V80H34V51Z" />
<path transform="translate(274 0)" d="M0 80V22Q0 0 23 0H93V80H62V57H31V80ZM31 37H62V20H38Q31 20 31 27Z" />
<path transform="translate(373 0)" d="M0 80V0H34L68 41V0H98V80H65L30 38V80Z" />
<path transform="translate(477 0)" d="M0 55H31V56Q31 62 39 62H56Q63 62 63 57Q63 52 55 51L25 48Q1 46 1 26V22Q1 0 25 0H68Q93 0 93 23V25H62Q62 18 54 18H39Q32 18 32 23Q32 28 40 29L70 32Q94 34 94 54V59Q94 80 70 80H25Q0 80 0 57Z" />
</g>
</svg>
<span aria-hidden="true" className="studioEmblem" />
<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ARTALYANS" viewBox="0 0 670 166" fill="currentColor" fillRule="evenodd">
<g transform="translate(0 0) scale(1 1)">
<path transform="translate(0 0)" d="M0 80V22Q0 0 23 0H93V80H62V57H31V80ZM31 37H62V20H38Q31 20 31 27Z" />
<path transform="translate(99 0)" d="M0 80V0H69Q94 0 94 22V28Q94 41 80 43Q94 45 94 60V80H63V62Q63 54 54 54H31V80ZM31 35H55Q63 35 63 28V26Q63 19 55 19H31Z" />
<path transform="translate(202 0)" d="M0 0H92V23H62V80H30V23H0Z" />
</g>
<g transform="translate(99 86) scale(1 1)">
<path transform="translate(0 0)" d="M0 80V22Q0 0 23 0H93V80H62V57H31V80ZM31 37H62V20H38Q31 20 31 27Z" />
<path transform="translate(99 0)" d="M0 0H31V58H78V80H0Z" />
<path transform="translate(171 0)" d="M0 0H34L50 28L66 0H100L65 51V80H34V51Z" />
<path transform="translate(274 0)" d="M0 80V22Q0 0 23 0H93V80H62V57H31V80ZM31 37H62V20H38Q31 20 31 27Z" />
<path transform="translate(373 0)" d="M0 80V0H34L68 41V0H98V80H65L30 38V80Z" />
<path transform="translate(477 0)" d="M0 55H31V56Q31 62 39 62H56Q63 62 63 57Q63 52 55 51L25 48Q1 46 1 26V22Q1 0 25 0H68Q93 0 93 23V25H62Q62 18 54 18H39Q32 18 32 23Q32 28 40 29L70 32Q94 34 94 54V59Q94 80 70 80H25Q0 80 0 57Z" />
</g>
</svg>
<span aria-hidden="true" className="studioEmblem" />
<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ARTALYANS" viewBox="0 0 670 166" fill="currentColor" fillRule="evenodd">
<g transform="translate(0 0) scale(1 1)">
<path transform="translate(0 0)" d="M0 80V22Q0 0 23 0H93V80H62V57H31V80ZM31 37H62V20H38Q31 20 31 27Z" />
<path transform="translate(99 0)" d="M0 80V0H69Q94 0 94 22V28Q94 41 80 43Q94 45 94 60V80H63V62Q63 54 54 54H31V80ZM31 35H55Q63 35 63 28V26Q63 19 55 19H31Z" />
<path transform="translate(202 0)" d="M0 0H92V23H62V80H30V23H0Z" />
</g>
<g transform="translate(99 86) scale(1 1)">
<path transform="translate(0 0)" d="M0 80V22Q0 0 23 0H93V80H62V57H31V80ZM31 37H62V20H38Q31 20 31 27Z" />
<path transform="translate(99 0)" d="M0 0H31V58H78V80H0Z" />
<path transform="translate(171 0)" d="M0 0H34L50 28L66 0H100L65 51V80H34V51Z" />
<path transform="translate(274 0)" d="M0 80V22Q0 0 23 0H93V80H62V57H31V80ZM31 37H62V20H38Q31 20 31 27Z" />
<path transform="translate(373 0)" d="M0 80V0H34L68 41V0H98V80H65L30 38V80Z" />
<path transform="translate(477 0)" d="M0 55H31V56Q31 62 39 62H56Q63 62 63 57Q63 52 55 51L25 48Q1 46 1 26V22Q1 0 25 0H68Q93 0 93 23V25H62Q62 18 54 18H39Q32 18 32 23Q32 28 40 29L70 32Q94 34 94 54V59Q94 80 70 80H25Q0 80 0 57Z" />
</g>
</svg>
</span>
</div>
<svg className="hardware" viewBox="0 0 80 114" aria-hidden="true">
<defs>
<linearGradient id="metal-artist1">
<stop stopColor="#54565a" />
<stop offset=".13" stopColor="#fcfaf1" />
<stop offset=".34" stopColor="#94908a" />
<stop offset=".57" stopColor="#fffcf5" />
<stop offset=".84" stopColor="#79776f" />
<stop offset="1" stopColor="#d0cfc5" />
</linearGradient>
</defs>
<g stroke="#484440" strokeWidth="1.1" fill="url(#metal-artist1)">
<rect x="11" y="12" width="58" height="28" rx="8" />
<rect x="33" y="38" width="14" height="18" rx="4" />
<rect x="26" y="47" width="28" height="9" rx="3" />
<path d="M37 53C12 66 8 103 33 109Q56 114 60 92L50 90C47 108 22 101 27 82Q29 73 42 65Q51 72 51 84L59 82Q58 62 44 53Z" />
<rect x="49" y="71" width="11" height="23" rx="3" transform="rotate(-13 55 82)" />
</g>
<path d="M18 22H62V30H18Z" fill="#382e25" />
<path d="M17 37H63M32 52h15" stroke="#fff9ed" strokeOpacity=".8" />
</svg>
<div className="tie" />
<div className="bob">
<button className="pass" type="button" aria-pressed="false" aria-label="Перевернуть бейдж · Артур">
<span className="face">
<span className="idTop">
<span className="stripMark">
<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ARTALYANS" viewBox="0 0 670 166" fill="currentColor" fillRule="evenodd">
<g transform="translate(0 0) scale(1 1)">
<path transform="translate(0 0)" d="M0 80V22Q0 0 23 0H93V80H62V57H31V80ZM31 37H62V20H38Q31 20 31 27Z" />
<path transform="translate(99 0)" d="M0 80V0H69Q94 0 94 22V28Q94 41 80 43Q94 45 94 60V80H63V62Q63 54 54 54H31V80ZM31 35H55Q63 35 63 28V26Q63 19 55 19H31Z" />
<path transform="translate(202 0)" d="M0 0H92V23H62V80H30V23H0Z" />
</g>
<g transform="translate(99 86) scale(1 1)">
<path transform="translate(0 0)" d="M0 80V22Q0 0 23 0H93V80H62V57H31V80ZM31 37H62V20H38Q31 20 31 27Z" />
<path transform="translate(99 0)" d="M0 0H31V58H78V80H0Z" />
<path transform="translate(171 0)" d="M0 0H34L50 28L66 0H100L65 51V80H34V51Z" />
<path transform="translate(274 0)" d="M0 80V22Q0 0 23 0H93V80H62V57H31V80ZM31 37H62V20H38Q31 20 31 27Z" />
<path transform="translate(373 0)" d="M0 80V0H34L68 41V0H98V80H65L30 38V80Z" />
<path transform="translate(477 0)" d="M0 55H31V56Q31 62 39 62H56Q63 62 63 57Q63 52 55 51L25 48Q1 46 1 26V22Q1 0 25 0H68Q93 0 93 23V25H62Q62 18 54 18H39Q32 18 32 23Q32 28 40 29L70 32Q94 34 94 54V59Q94 80 70 80H25Q0 80 0 57Z" />
</g>
</svg>
</span>
<span>02</span>
</span>
<span className="portrait">
<img loading="lazy" alt="Артур Гультяев" className="artistPortrait" width="3024" height="4032" draggable="false" style={{"objectPosition":"50% 34%"} as React.CSSProperties} src="/artalyans/photos/portrait2.jpg" />
</span>
<span className="badgeFoot">
<span className="role">
<span lang="ru">Артур</span>
<span lang="en">Artur</span>
</span>
<span aria-hidden="true" className="studioEmblem" />
</span>
<span className="shinePrint" />
</span>
<span className="reverse" aria-hidden="true">
<span className="rearBrand">
<span className="stripMark">
<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ARTALYANS" viewBox="0 0 670 166" fill="currentColor" fillRule="evenodd">
<g transform="translate(0 0) scale(1 1)">
<path transform="translate(0 0)" d="M0 80V22Q0 0 23 0H93V80H62V57H31V80ZM31 37H62V20H38Q31 20 31 27Z" />
<path transform="translate(99 0)" d="M0 80V0H69Q94 0 94 22V28Q94 41 80 43Q94 45 94 60V80H63V62Q63 54 54 54H31V80ZM31 35H55Q63 35 63 28V26Q63 19 55 19H31Z" />
<path transform="translate(202 0)" d="M0 0H92V23H62V80H30V23H0Z" />
</g>
<g transform="translate(99 86) scale(1 1)">
<path transform="translate(0 0)" d="M0 80V22Q0 0 23 0H93V80H62V57H31V80ZM31 37H62V20H38Q31 20 31 27Z" />
<path transform="translate(99 0)" d="M0 0H31V58H78V80H0Z" />
<path transform="translate(171 0)" d="M0 0H34L50 28L66 0H100L65 51V80H34V51Z" />
<path transform="translate(274 0)" d="M0 80V22Q0 0 23 0H93V80H62V57H31V80ZM31 37H62V20H38Q31 20 31 27Z" />
<path transform="translate(373 0)" d="M0 80V0H34L68 41V0H98V80H65L30 38V80Z" />
<path transform="translate(477 0)" d="M0 55H31V56Q31 62 39 62H56Q63 62 63 57Q63 52 55 51L25 48Q1 46 1 26V22Q1 0 25 0H68Q93 0 93 23V25H62Q62 18 54 18H39Q32 18 32 23Q32 28 40 29L70 32Q94 34 94 54V59Q94 80 70 80H25Q0 80 0 57Z" />
</g>
</svg>
</span>
<span aria-hidden="true" className="studioEmblem" />
</span>
<b>
<span lang="ru">Артур<br />Гультяев</span>
<span lang="en">Artur<br />Gultyaev</span>
</b>
<span className="byline">
<span lang="ru">Кашак · Ведущий художник</span>
<span lang="en">Kashak · Lead artist</span>
</span>
<span className="bio">
<span lang="ru">Пишет портреты в стиле гиперреализма. Его работы есть в коллекциях артистов в России и за рубежом.</span>
<span lang="en">He paints hyperrealistic portraits. His work is in the collections of performers in Russia and abroad.</span>
</span>
<svg className="study" viewBox="0 0 244 78" aria-hidden="true" fill="currentColor">
<g opacity="0.37">
<path d="M3 62h11v-6h10v-4h14l4-7h4l2-8 2 8h4l5 8h9l5-6h12v17H3ZM159 66V52h13l6-8h8l5-10 5 10h11l7 8h11v3h6v6h9v5Z" />
<path d="M32 58v-4q1 -3.2 2 0v4ZM37 58v-4q1 -3.2 2 0v4ZM42 58v-4q1 -3.2 2 0v4ZM47 58v-4q1 -3.2 2 0v4ZM52 58v-4q1 -3.2 2 0v4Z" fill="#A12616" />
<path d="M181 54v-4q1 -3.2 2 0v4ZM186 54v-4q1 -3.2 2 0v4ZM191 54v-4q1 -3.2 2 0v4ZM196 54v-4q1 -3.2 2 0v4ZM201 54v-4q1 -3.2 2 0v4Z" fill="#A12616" />
<circle cx="11" cy="63" r="4" />
<circle cx="19" cy="60" r="6" />
<circle cx="24" cy="56" r="4" />
<circle cx="31" cy="55" r="6" />
<circle cx="65" cy="54" r="6" />
<circle cx="197" cy="56" r="6" />
<circle cx="211" cy="55" r="9" />
<circle cx="222" cy="57" r="6" />
<circle cx="233" cy="61" r="4" />
<path d="M17 53v-5l2-4 2 4v5ZM213 49v-7l2-6 2 6v6Z" />
</g>
<g transform="translate(50 27) scale(0.82)">
<path d="M-6 0Q-3-.4 0 1.7 2-1.5 6-1.8 2-.3.4 3.3h-.7Q-2.7.7-6 0Z" />
</g>
<g transform="translate(38 33) scale(0.52)">
<path d="M-6 0Q-3-.4 0 1.7 2-1.5 6-1.8 2-.3.4 3.3h-.7Q-2.7.7-6 0Z" />
</g>
<g transform="translate(200 20) scale(0.62)">
<path d="M-6 0Q-3-.4 0 1.7 2-1.5 6-1.8 2-.3.4 3.3h-.7Q-2.7.7-6 0Z" />
</g>
<g opacity="0.82">
<circle cx="22" cy="64" r="4" />
<circle cx="30" cy="63" r="5" />
<circle cx="38" cy="61" r="6" />
<circle cx="43" cy="61" r="7" />
<circle cx="49" cy="62" r="4" />
<circle cx="54" cy="65" r="3" />
<circle cx="190" cy="64" r="4" />
<circle cx="196" cy="61" r="7" />
<circle cx="204" cy="63" r="5" />
<circle cx="212" cy="63" r="5" />
<circle cx="216" cy="64" r="4" />
<circle cx="222" cy="65" r="3" />
<path d="M9 68 35 65H56v3ZM184 66H211L240 68H184Z" />
</g>
<g transform="translate(123 0.9) scale(1)">
<g transform="translate(0 0) scale(1)">
<path d="M-.45.3h.9v1.5h1.4v.9H.45V5h-.9V2.7h-1.4v-.9h1.4Z" />
</g>
<path d="M0 4c-.5 2-3 2.1-3 4a3 3 0 0 0 1.3 2.3V14l-11.6 24H-11v8h22v-8H13.3L1.7 14v-3.7A3 3 0 0 0 3 8c0-1.9-2.5-2-3-4Z" />
<path d="M-.6 15H.6L1 34H-1ZM-2 20-5 34h-3ZM2 20 5 34h3Z" fill="#A12616" />
<path d="M-11 38l4-3 3.5 3L0 35l3.5 3L7 35l4 3v2l-4-3-3.5 3L0 37l-3.5 3L-7 37l-4 3Z" fill="#A12616" />
</g>
<g transform="translate(78 24) scale(0.76)">
<g transform="translate(0 0) scale(1)">
<path d="M-.45.3h.9v1.5h1.4v.9H.45V5h-.9V2.7h-1.4v-.9h1.4Z" />
</g>
<path d="M0 4c-1.8 4.7-8.8 5-9 11.6-.15 3.2 1.6 5.2 3.3 6.4H5.7c1.7-1.2 3.45-3.2 3.3-6.4C8.8 9 1.8 8.7 0 4Z" />
<path d="M0 5c-1.6 6.2-1.6 14 0 17 1.2-3 1.5-11.3 0-17ZM-2 8q-8 7-2 14h1.7Q-7 16-2 8ZM2 8q8 7 2 14H2.3Q7 16 2 8Z" fill="#A12616" />
<path d="M-6.3 23h12.6v2h-1v9l2 2h-15l2-2v-9h-1Z" />
<path d="M-4.05 32.6v-4.7q0.95 -3.04 1.9 0v4.7ZM-0.9499999999999997 32.6v-4.7q0.95 -3.04 1.9 0v4.7ZM2.1500000000000004 32.6v-4.7q0.95 -3.04 1.9 0v4.7Z" fill="#A12616" />
</g>
<g transform="translate(96 10) scale(1.08)">
<g transform="translate(0 0) scale(1)">
<path d="M-.45.3h.9v1.5h1.4v.9H.45V5h-.9V2.7h-1.4v-.9h1.4Z" />
</g>
<path d="M0 4c-1.8 4.7-8.8 5-9 11.6-.15 3.2 1.6 5.2 3.3 6.4H5.7c1.7-1.2 3.45-3.2 3.3-6.4C8.8 9 1.8 8.7 0 4Z" />
<path d="M.5 5Q.5 11-8.8 15.4q0 1.6.7 3.2Q2.7 12.5.5 5ZM3 8q2 5-9 13l1.5 1h2Q8 12.5 3 8Zm4 3q2 4-6 11h3q6.7-6 3-11Z" fill="#A12616" />
<path d="M-6.3 23h12.6v2h-1v9l2 2h-15l2-2v-9h-1Z" />
<path d="M-4.05 32.6v-4.7q0.95 -3.04 1.9 0v4.7ZM-0.9499999999999997 32.6v-4.7q0.95 -3.04 1.9 0v4.7ZM2.1500000000000004 32.6v-4.7q0.95 -3.04 1.9 0v4.7Z" fill="#A12616" />
</g>
<g transform="translate(149 13) scale(1.04)">
<g transform="translate(0 0) scale(1)">
<path d="M-.45.3h.9v1.5h1.4v.9H.45V5h-.9V2.7h-1.4v-.9h1.4Z" />
</g>
<path d="M0 4c-1.8 4.7-8.8 5-9 11.6-.15 3.2 1.6 5.2 3.3 6.4H5.7c1.7-1.2 3.45-3.2 3.3-6.4C8.8 9 1.8 8.7 0 4Z" />
<path d="M-8.5 13.2-5 15.5-2 12.8 1 15.5 4 12.8 7 15.5 8.5 13.8l.5 2-2 2.5L4 15.6l-3 2.7-3-2.7-3 2.7-4-3.1ZM-7 11 0 7.6 7 11 0 9Z" fill="#A12616" />
<path d="M-6.3 23h12.6v2h-1v9l2 2h-15l2-2v-9h-1Z" />
<path d="M-4.05 32.6v-4.7q0.95 -3.04 1.9 0v4.7ZM-0.9499999999999997 32.6v-4.7q0.95 -3.04 1.9 0v4.7ZM2.1500000000000004 32.6v-4.7q0.95 -3.04 1.9 0v4.7Z" fill="#A12616" />
</g>
<g transform="translate(166 25) scale(0.68)">
<g transform="translate(0 0) scale(1)">
<path d="M-.45.3h.9v1.5h1.4v.9H.45V5h-.9V2.7h-1.4v-.9h1.4Z" />
</g>
<path d="M0 4c-1.8 4.7-8.8 5-9 11.6-.15 3.2 1.6 5.2 3.3 6.4H5.7c1.7-1.2 3.45-3.2 3.3-6.4C8.8 9 1.8 8.7 0 4Z" />
<path d="M.5 5Q.5 11-8.8 15.4q0 1.6.7 3.2Q2.7 12.5.5 5ZM3 8q2 5-9 13l1.5 1h2Q8 12.5 3 8Zm4 3q2 4-6 11h3q6.7-6 3-11Z" fill="#A12616" />
<path d="M-6.3 23h12.6v2h-1v9l2 2h-15l2-2v-9h-1Z" />
<path d="M-4.05 32.6v-4.7q0.95 -3.04 1.9 0v4.7ZM-0.9499999999999997 32.6v-4.7q0.95 -3.04 1.9 0v4.7ZM2.1500000000000004 32.6v-4.7q0.95 -3.04 1.9 0v4.7Z" fill="#A12616" />
</g>
<path d="M52 68 70 55v-4l8-5 9 5v-6h8v-4h15v-4h28v5h15v5h8l6 4v5l22 12Z" />
<path d="M70 59 59 68h5l11-9ZM163 60l13 8h4l-13-8Z" fill="#A12616" />
<path d="M60 66v-7l6-5v-7l4-7 4 7v5l5 4v10ZM165 58v-7l5-10 5 10v4l10 8v5Z" />
<path d="M76 67v-6q2.2 -7.040000000000001 4.4 0v6ZM82.8 67v-6q2.2 -7.040000000000001 4.4 0v6ZM89.6 67v-6q2.2 -7.040000000000001 4.4 0v6Z" fill="#A12616" />
<path d="M145 67v-6q2.2 -7.040000000000001 4.4 0v6ZM151.8 67v-6q2.2 -7.040000000000001 4.4 0v6ZM158.6 67v-6q2.2 -7.040000000000001 4.4 0v6Z" fill="#A12616" />
<path d="M87 52h18v2H87ZM139 52h18v2h-18ZM107 48h32v1.5h-32ZM99 54h9v1.5h-9ZM138 54h9v1.5h-9Z" fill="#A12616" />
<path d="M95 68v-6q1-4 6-7 5 3 6 7v6ZM139 68v-6q1-4 6-7 5 3 6 7v6Z" fill="#A12616" />
<path d="M97 68v-5q1-3 4-5 3 2 4 5v5ZM141 68v-5q1-3 4-5 3 2 4 5v5Z" />
<path d="M109 67V53l4-4 5 4v14ZM128 67V53l5-4 4 4v14Z" fill="#A12616" />
<path d="M111 67V54l2-2 3 2v13ZM130 67V54l3-2 2 2v13Z" />
<path d="M119 68V57q0-2 4-5 4 3 4 5v11Z" fill="#A12616" />
<path d="M112.5 64v-6q1 -3.2 2 0v6ZM131.5 64v-6q1 -3.2 2 0v6Z" fill="#A12616" />
<path d="M121 60v-2l2-2 2 2v2Z" />
<path d="m68 52 2-3 2 3m96 2 2-3 2 3" fill="none" stroke="#a12616" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
<g transform="translate(123 24) scale(1.03)">
<path d="M0 4c-1.8 4.7-8.8 5-9 11.6-.15 3.2 1.6 5.2 3.3 6.4H5.7c1.7-1.2 3.45-3.2 3.3-6.4C8.8 9 1.8 8.7 0 4Z" stroke="#A12616" strokeWidth="2.5" />
</g>
<g transform="translate(123 24) scale(1.03)">
<g transform="translate(0 0) scale(1)">
<path d="M-.45.3h.9v1.5h1.4v.9H.45V5h-.9V2.7h-1.4v-.9h1.4Z" />
</g>
<path d="M0 4c-1.8 4.7-8.8 5-9 11.6-.15 3.2 1.6 5.2 3.3 6.4H5.7c1.7-1.2 3.45-3.2 3.3-6.4C8.8 9 1.8 8.7 0 4Z" />
<path d="M0 5c-1.6 6.2-1.6 14 0 17 1.2-3 1.5-11.3 0-17ZM-2 8q-8 7-2 14h1.7Q-7 16-2 8ZM2 8q8 7 2 14H2.3Q7 16 2 8Z" fill="#A12616" />
<path d="M-6.3 23h12.6v2h-1v9l2 2h-15l2-2v-9h-1Z" />
<path d="M-4.05 32.6v-4.7q0.95 -3.04 1.9 0v4.7ZM-0.9499999999999997 32.6v-4.7q0.95 -3.04 1.9 0v4.7ZM2.1500000000000004 32.6v-4.7q0.95 -3.04 1.9 0v4.7Z" fill="#A12616" />
</g>
<path d="M116 49h14v19h-14Z" />
<path d="M118.4 54.2v-3.3q1.05 -3.3600000000000003 2.1 0v3.3ZM121.95 54.2v-3.3q1.05 -3.3600000000000003 2.1 0v3.3ZM125.5 54.2v-3.3q1.05 -3.3600000000000003 2.1 0v3.3Z" fill="#A12616" />
<path d="M119 68v-6q0-2.8 4-4.8 4 2 4 4.8v6Z" fill="#A12616" />
<path d="M115 55.1h16v1.35h-16ZM91 44h12v1.3H91ZM143 44h12v1.4h-12Z" fill="#A12616" />
<path d="M92 50.4v-3q0.95 -3.04 1.9 0v3ZM95.8 50.4v-3q0.95 -3.04 1.9 0v3ZM99.6 50.4v-3q0.95 -3.04 1.9 0v3Z" fill="#A12616" />
<path d="M144.5 50.4v-3q0.95 -3.04 1.9 0v3ZM148.1 50.4v-3q0.95 -3.04 1.9 0v3ZM151.7 50.4v-3q0.95 -3.04 1.9 0v3Z" fill="#A12616" />
<path d="M1 68H243L235 70H9Z" />
<g opacity="0.6">
<path d="M29 72H83L53 73ZM93 72H200L134 73.5ZM209 72h17l-13 1Z" />
</g>
</svg>
</span>
</button>
<span className="hole" />
</div>
</div>
</div>
<div className="artistTools">
<div className="pickArtist" role="group" aria-label="Художники">
<button type="button" className="artistName" data-artist="0" aria-pressed="true">
<span lang="ru">Илья</span>
<span lang="en">Ilya</span>
</button>
<button type="button" className="artistName" data-artist="1" aria-pressed="false">
<span lang="ru">Артур</span>
<span lang="en">Artur</span>
</button>
</div>
<button className="passHint" aria-pressed="false" type="button">
<span lang="ru">Перевернуть бейдж</span>
<span lang="en">Flip the badge</span> <span>↻</span>
</button>
</div>
</div>
<button className="down" data-travel="clients" type="button" aria-label="Наши заказчики">↓</button>
</section>
  );
}

function Clients() {
  return (
<section id="clients" aria-labelledby="clients-title">
<h2 id="clients-title">
<span lang="ru">Наши заказчики</span>
<span lang="en">Our clients</span>
</h2>
<ul>
<li className="pik">
<img loading="lazy" alt="ПИК" draggable="false" src="/artalyans/photos/studio1.svg" />
</li>
<li className="oil">
<img loading="lazy" alt="ЛУКОЙЛ" draggable="false" src="/artalyans/photos/studio2.svg" />
</li>
<li className="aero">
<img loading="lazy" alt="Аэрофлот" draggable="false" src="/artalyans/photos/studio3.png" />
</li>
<li className="benz">
<img loading="lazy" alt="Mercedes-Benz" draggable="false" src="/artalyans/photos/studio4.png" />
</li>
<li className="kids">
<img loading="lazy" alt="Детский мир" draggable="false" src="/artalyans/photos/studio5.png" />
</li>
<li className="apple">
<img loading="lazy" alt="Apple" draggable="false" src="/artalyans/photos/studio6.svg" />
</li>
</ul>
</section>
  );
}

function Geography() {
  return (
<section id="places" className="scene cardboard">
<div className="globeArt">
<canvas id="pencilWorld" width="838" height="838" tabIndex={0} role="group" aria-describedby="studio-locations" aria-label="Глобус. Чтобы повернуть, проведите по нему или нажмите стрелку влево или вправо" />
</div>
<div className="copyMap">
<div className="overline">
<span lang="ru">География работ</span>
<span lang="en">Locations</span>
</div>
<h2>
<span lang="ru">Работаем<br />по всему<br />миру</span>
<span lang="en">We paint<br />worldwide</span>
</h2>
<p id="studio-locations" className="sr-only">
  <span lang="ru">Студия ARTALYANS находится в Москве. Среди городов, где мы работали, Москва, Санкт-Петербург, Ярославль, Рыбинск, Череповец, Когалым и Сочи.</span>
  <span lang="en">ARTALYANS is based in Moscow. Our projects include work in Moscow, St. Petersburg, Yaroslavl, Rybinsk, Cherepovets, Kogalym, and Sochi.</span>
</p>
<div className="mapWorks">
<button type="button" data-related="23" />
<button type="button" data-related="5" />
</div>
</div>
</section>
  );
}

function Process() {
  return (
<section id="process" className="scene method">
<div className="copyProcess">
<div className="overline">
<span lang="ru">От идеи до росписи</span>
<span lang="en">From idea to mural</span>
</div>
<h2>
<span lang="ru">Как мы<br />работаем</span>
<span lang="en">How<br />we work</span>
</h2>
<div className="stages">
<button type="button" data-stepid="0" aria-pressed="true">
<span className="stepName">
<i>01</i>
<span lang="ru">Знакомство</span>
<span lang="en">The brief</span>
</span>
<span className="explain">
<span lang="ru">В этом проекте для ПИК у нас узкая стена и свет сверху. Смотрим, что будет видно от двери.</span>
<span lang="en">This PIK project has a narrow wall and overhead light. We look at the wall from the doorway.</span>
</span>
</button>
<button type="button" data-stepid="1" aria-pressed="false">
<span className="stepName">
<i>02</i>
<span lang="ru">Эскиз и согласование</span>
<span lang="en">Sketch and approval</span>
</span>
<span className="explain">
<span lang="ru">На бумаге ищем форму и цвет ракушки. Примеряем эскиз на фото и вместе с заказчиком выбираем размер и место для рисунка.</span>
<span lang="en">We explore shapes and colors on paper, then place the sketch on a photo of the room and agree on size and position with the client.</span>
</span>
</button>
<button type="button" data-stepid="2" aria-pressed="false">
<span className="stepName">
<i>03</i>
<span lang="ru">Реализация</span>
<span lang="en">Painting the mural</span>
</span>
<span className="explain">
<span lang="ru">Переносим контур на стену. Углубляем тени между складками и добавляем тонкие блики перламутра.</span>
<span lang="en">We transfer the outline to the wall, deepen the shadows between folds, and add pearly highlights.</span>
</span>
</button>
</div>
<button type="button" className="replayStory">
<span>↻</span> <span lang="ru">Повторить</span>
<span lang="en">Replay</span>
</button>
</div>
<div className="compareBox">
<div className="wallView">
<img className="finishedWall" src="/artalyans/media/9ebbb1a2c7c7f41a586f.jpeg" alt="ПИК · Ракушка. Роспись на чёрной стене" draggable="false" />
<canvas className="shellRoom" width="853" height="1280" aria-hidden="true" />
<img className="shellRef" hidden style={{"display":"none"} as React.CSSProperties} alt="" src="/artalyans/media/1ae193019996caf40a07.webp" />
<div className="curtain">
<div className="barCompare">
<i>‹ ›</i>
</div>
<input className="sliderControl" type="range" min="0" max="100" step="1" defaultValue="50" aria-label="Сравнить до и после" />
</div>
</div>
<div className="bottomCompare">
<button type="button" data-related="3" className="startCaption">
<span lang="ru">ПИК · Ракушка</span>
<span lang="en">PIK · Seashell</span> ↗</button>
<span className="modelCaption">
<span lang="ru">Визуализация</span>
<span lang="en">Simulation</span>
</span>
<button className="compareNow" type="button">
<span lang="ru">Сравнить</span>
<span lang="en">Compare</span>
</button>
<button type="button" data-related="3" className="realCaption">
<span lang="ru">Фото</span>
<span lang="en">Photo</span> ↗</button>
</div>
</div>
</section>
  );
}

function BeforeAfter() {
  return (
<section id="compare">
<div className="legend">
<div className="overline">
<span lang="ru">В движении</span>
<span lang="en">In Motion</span>
</div>
<h2>
<span lang="ru">От контура<br />к цвету</span>
<span lang="en">From outline<br />to color</span>
</h2>
</div>
<div className="comparison">
<div className="labels">
<b>
<span lang="ru">Контур</span>
<span lang="en">Outline</span>
</b>
<b>
<span lang="ru">Готовая роспись</span>
<span lang="en">Finished mural</span>
</b>
</div>
<div className="slide">
<img className="wall" loading="lazy" src="/artalyans/photos/in-motion-color.jpg" id="finished" alt="Цветные фигуры на правой части стены" />
<div className="clip">
<img className="wall" loading="eager" src="/artalyans/photos/in-motion-ink.jpg" id="contour" alt="Контуры тех же фигур до заливки цветом" />
</div>
<div className="line" aria-hidden="true">
<span>
<svg width="26" height="22" viewBox="0 0 26 22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
<path d="M9 6 4 11l5 5m8-10 5 5-5 5" />
</svg>
</span>
</div>
<input type="range" min="0" max="100" step="1" defaultValue="50" aria-label="Доля рисунка в контуре" />
</div>
</div>
</section>
  );
}

function Contacts() {
  return (
<section id="contact" className="scene contactStudio">
<h2>
<span lang="ru">Обсудим<br />вашу задачу?</span>
<span lang="en">Have a project<br />in mind?</span>
</h2>
<div className="contactActions">
<a className="contactGlass" href="tel:+79683772770">
<svg viewBox="0 0 52 52" aria-hidden="true">
<path d="M37.4 32.2v3.35a2.18 2.18 0 0 1-2.45 2.18C24.42 36.5 15.58 27.8 14.35 17.15A2.23 2.23 0 0 1 16.56 14.7h3.33a2.15 2.15 0 0 1 2.15 1.87 15.8 15.8 0 0 0 1.01 3.68 2.2 2.2 0 0 1-.49 2.41l-1.42 1.43a17.6 17.6 0 0 0 6.94 6.93l1.42-1.42a2.22 2.22 0 0 1 2.43-.51c1.14.47 2.38.83 3.6.99a2.18 2.18 0 0 1 1.87 2.12Z" />
</svg>
<span className="contactLabel">
<span lang="ru">Позвонить в студию</span>
<span lang="en">Call the studio</span>
</span>
</a>
<a className="contactGlass" href="mailto:info@newartalyans.ru">
<svg viewBox="0 0 52 52" aria-hidden="true">
<rect x="14" y="17.1" width="24" height="17.8" rx="3.15" />
<path d="M14.75 18.65 24.7 26.65Q26 27.7 27.3 26.65l9.95-8" />
</svg>
<span className="contactLabel">
<span lang="ru">Написать на почту</span>
<span lang="en">Email the studio</span>
</span>
</a>
</div>
<div className="closingLine">
<span className="studioEmblem" role="img" aria-label="ARTALYANS" />
<button type="button" className="backUp">
<span lang="ru">К портфолио ↑</span>
<span lang="en">Portfolio ↑</span>
</button>
</div>
</section>
  );
}

function StudioStory() {
  return (
<div id="story">

<Artists />


<Clients />
<div id="personal">
<div className="lead">
<p>
<span lang="ru">Помимо росписи стен мы создаём <strong>авторские картины.</strong> Некоторые из них находятся в частных коллекциях известных российских и зарубежных артистов.</span>
<span lang="en">We also create <strong>original paintings.</strong> Some are in the private collections of well-known performers in Russia and abroad.</span>
</p>
<div className="step">
<button type="button" aria-label="Предыдущий снимок" aria-controls="prints" disabled>
<svg aria-hidden="true" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
<path d="M3 16h26M18 6l11 10-11 10" />
</svg>
</button>
<button type="button" aria-label="Следующий снимок" aria-controls="prints">
<svg aria-hidden="true" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
<path d="M3 16h26M18 6l11 10-11 10" />
</svg>
</button>
</div>
</div>
<ul id="prints" aria-label="Авторские картины и фотографии с работами">
<li>
<button type="button" aria-haspopup="dialog" aria-label="Рассмотреть фото. Женщина сидит на диване рядом с портретом на жёлтом фоне">
<img loading="lazy" alt="Женщина сидит на диване рядом с портретом на жёлтом фоне" src="/artalyans/photos/studio8.jpg" draggable="false" />
</button>
</li>
<li>
<button type="button" aria-haspopup="dialog" aria-label="Рассмотреть фото. Двое мужчин с портретом на тёмном фоне">
<img loading="lazy" alt="Двое мужчин с портретом на тёмном фоне" src="/artalyans/photos/artist-img_3123.jpg" draggable="false" />
</button>
</li>
<li>
<button type="button" aria-haspopup="dialog" aria-label="Рассмотреть фото. Девушка с портретом в чёрной раме у жёлтой стены">
<img loading="lazy" alt="Девушка с портретом в чёрной раме у жёлтой стены" src="/artalyans/photos/studio10.jpg" draggable="false" />
</button>
</li>
<li>
<button type="button" aria-haspopup="dialog" aria-label="Рассмотреть фото. Две девушки держат свои портреты в рамах">
<img loading="lazy" alt="Две девушки держат свои портреты в рамах" src="/artalyans/photos/artist-img_3126.jpg" draggable="false" />
</button>
</li>
<li>
<button type="button" aria-haspopup="dialog" aria-label="Рассмотреть фото. Картина с рядами разноцветных флаконов">
<img loading="lazy" alt="Картина с рядами разноцветных флаконов" src="/artalyans/photos/studio11.jpg" draggable="false" />
</button>
</li>
<li>
<button type="button" aria-haspopup="dialog" aria-label="Рассмотреть фото. Трое людей с графическим портретом в светлой раме">
<img loading="lazy" alt="Трое людей с графическим портретом в светлой раме" src="/artalyans/photos/studio12.jpg" draggable="false" />
</button>
</li>
<li>
<button type="button" aria-haspopup="dialog" aria-label="Рассмотреть фото. Двое мужчин с женским портретом у автомобиля">
<img loading="lazy" alt="Двое мужчин с женским портретом у автомобиля" src="/artalyans/photos/artist-img_3129.jpg" draggable="false" />
</button>
</li>
<li>
<button type="button" aria-haspopup="dialog" aria-label="Рассмотреть фото. Трое мужчин с портретом девушки на фоне афиши">
<img loading="lazy" alt="Трое мужчин с портретом девушки на фоне афиши" src="/artalyans/photos/artist-img_3124.jpg" draggable="false" />
</button>
</li>
<li>
<button type="button" aria-haspopup="dialog" aria-label="Рассмотреть фото. Мужчина с портретом в бейсболке">
<img loading="lazy" alt="Мужчина с портретом в бейсболке" src="/artalyans/photos/studio14.jpg" draggable="false" />
</button>
</li>
</ul>
</div>
<section id="publications" className="press">
<h2>
<span lang="ru">О нас пишут</span>
<span lang="en">In the press</span>
</h2>
<div>
<a rel="noopener noreferrer" target="_blank" href="https://regions.ru/odintsovo/vlast-obshestvo/legendarnym-russkim-vityazyam-posvyatyat-mural-v-kubinke">
<span>
<span lang="ru">REGIONS</span>
<span lang="en">REGIONS</span>
</span>
<span>
<span lang="ru">«Русские Витязи» в Кубинке</span>
<span lang="en">The Russian Knights mural in Kubinka</span>
</span>
<span aria-hidden="true">↗</span>
</a>
<a rel="noopener noreferrer" target="_blank" href="https://rgo.ru/activity/redaction/news/v-moskve-poyavilos-graffiti-s-nikolaem-przhevalskim/">
<span>
<span lang="ru">РГО</span>
<span lang="en">Russian Geographical Society</span>
</span>
<span>
<span lang="ru">Портрет Пржевальского</span>
<span lang="en">A portrait of Nikolay Przhevalsky</span>
</span>
<span aria-hidden="true">↗</span>
</a>
<a rel="noopener noreferrer" target="_blank" href="https://www.mskagency.ru/materials/2734389">
<span>
<span lang="ru">Агентство «Москва»</span>
<span lang="en">Moskva News Agency</span>
</span>
<span>
<span lang="ru">Сергей Бодров на Кременчугской</span>
<span lang="en">Sergei Bodrov on Kremenchugskaya Street</span>
</span>
<span aria-hidden="true">↗</span>
</a>
</div>
</section>

<Geography />


<Process />


<BeforeAfter />


<Contacts />

</div>
  );
}

function ProjectDialog() {
  return (
<dialog id="fullArt" aria-labelledby="fullArtName">
<div className="viewbar">
<button className="closeArt">
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" aria-hidden="true" style={{"transform":"rotate(90deg)"} as React.CSSProperties}>
<path d="M12 2v19M4 13l8 8 8-8" />
</svg>
<span lang="ru">К работам</span>
<span lang="en">Back to projects</span>
</button>
<div className="arrows">
<button className="prevArt" aria-label="Предыдущая работа">
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" aria-hidden="true" style={{"transform":"rotate(90deg)"} as React.CSSProperties}>
<path d="M12 2v19M4 13l8 8 8-8" />
</svg>
</button>
<button className="nextArt" aria-label="Следующая работа">
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" aria-hidden="true" style={{"transform":"rotate(-90deg)"} as React.CSSProperties}>
<path d="M12 2v19M4 13l8 8 8-8" />
</svg>
</button>
</div>
</div>
<div className="viewPhoto" />
<div className="viewCaption">
<h2 id="fullArtName" />
<p lang="ru" />
</div>
<div className="artTools">
<div className="artUtility">
<button className="copyWork" type="button" aria-label="Скопировать ссылку">
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
<path d="M10 13.8a4.8 4.8 0 0 0 6.9-.3l3.2-3.3a4.7 4.7 0 0 0-6.7-6.6l-1.6 1.6M14 10.2a4.8 4.8 0 0 0-6.9.3l-3.2 3.3a4.7 4.7 0 0 0 6.7 6.6l1.6-1.6" />
</svg>
</button>
</div>
<div className="artReach" />
<div className="linkNotice" hidden>
<span role="status" aria-live="polite" />
<input aria-label="Ссылка на проект" readOnly hidden />
<button type="button" aria-label="Закрыть">×</button>
</div>
</div>
</dialog>
  );
}

function Archive() {
  return (
<dialog id="archive" aria-labelledby="archiveHeading">
<header>
<div className="brandMark">
<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ARTALYANS" viewBox="0 0 670 166" fill="currentColor" fillRule="evenodd">
<g transform="translate(0 0) scale(1 1)">
<path transform="translate(0 0)" d="M0 80V22Q0 0 23 0H93V80H62V57H31V80ZM31 37H62V20H38Q31 20 31 27Z" />
<path transform="translate(99 0)" d="M0 80V0H69Q94 0 94 22V28Q94 41 80 43Q94 45 94 60V80H63V62Q63 54 54 54H31V80ZM31 35H55Q63 35 63 28V26Q63 19 55 19H31Z" />
<path transform="translate(202 0)" d="M0 0H92V23H62V80H30V23H0Z" />
</g>
<g transform="translate(99 86) scale(1 1)">
<path transform="translate(0 0)" d="M0 80V22Q0 0 23 0H93V80H62V57H31V80ZM31 37H62V20H38Q31 20 31 27Z" />
<path transform="translate(99 0)" d="M0 0H31V58H78V80H0Z" />
<path transform="translate(171 0)" d="M0 0H34L50 28L66 0H100L65 51V80H34V51Z" />
<path transform="translate(274 0)" d="M0 80V22Q0 0 23 0H93V80H62V57H31V80ZM31 37H62V20H38Q31 20 31 27Z" />
<path transform="translate(373 0)" d="M0 80V0H34L68 41V0H98V80H65L30 38V80Z" />
<path transform="translate(477 0)" d="M0 55H31V56Q31 62 39 62H56Q63 62 63 57Q63 52 55 51L25 48Q1 46 1 26V22Q1 0 25 0H68Q93 0 93 23V25H62Q62 18 54 18H39Q32 18 32 23Q32 28 40 29L70 32Q94 34 94 54V59Q94 80 70 80H25Q0 80 0 57Z" />
</g>
</svg>
</div>
<div role="navigation" className="studioNav">
<button type="button" data-travel="portfolio">
<span lang="ru">Портфолио</span>
<span lang="en">Portfolio</span>
</button>
<button type="button" data-travel="studio">
<span lang="ru">О студии</span>
<span lang="en">The studio</span>
</button>
<button type="button" data-travel="places">
<span lang="ru">География</span>
<span lang="en">Locations</span>
</button>
<button type="button" data-travel="process">
<span lang="ru">Как мы работаем</span>
<span lang="en">Process</span>
</button>
<button type="button" data-travel="contact">
<span lang="ru">Контакты</span>
<span lang="en">Contact</span>
</button>
</div>
<button className="goBack" type="button">
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" aria-hidden="true" style={{"transform":"rotate(90deg)"} as React.CSSProperties}>
<path d="M12 2v19M4 13l8 8 8-8" />
</svg>
<span lang="ru">Назад</span>
<span lang="en">Back</span>
</button>
</header>
<div className="greeting">
<div className="signature">
<canvas width="560" height="416" aria-hidden="true" />
<div>
<span lang="ru">Портфолио</span>
<span lang="en">Portfolio</span>
</div>
</div>
<h1 id="archiveHeading">
<span lang="ru">Росписи,<br /> вдохновлённые<br /> реальными <br className="mobileBreak" />историями</span>
<span lang="en">Murals<br /> inspired by<br /> real stories</span>
</h1>
</div>
<div className="collection">
<div className="tabs">
<p id="services" className="sr-only">
  <span lang="ru">Художественная роспись стен для квартир, домов, офисов и коммерческих пространств. Роспись фасадов зданий, промышленных объектов, мебели и арт-объектов. От эскиза до реализации с точным расчётом и договором.</span>
  <span lang="en">Custom murals for homes, offices, and commercial spaces. We paint building facades, industrial structures, furniture, and art objects, from the first sketch to the completed project, with a detailed estimate and a contract.</span>
</p>
<div className="categories" role="group" aria-labelledby="archiveHeading" aria-describedby="services">
<button data-group="0" aria-pressed="true" aria-controls="worksGrid">
<span lang="ru">Все работы</span>
<span lang="en">All projects</span>
</button>
<button data-group="1" aria-pressed="false" aria-controls="worksGrid">
<span lang="ru">Интерьеры</span>
<span lang="en">Interiors</span>
</button>
<button data-group="2" aria-pressed="false" aria-controls="worksGrid">
<span lang="ru">Фасады</span>
<span lang="en">Facades</span>
</button>
<button data-group="3" aria-pressed="false" aria-controls="worksGrid">
<span lang="ru">Промышленные объекты</span>
<span lang="en">Industrial sites</span>
</button>
</div>
</div>
<div className="artGuide">
<button className="jump" aria-label="К работам">
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" aria-hidden="true" style={{"transform":"rotate(0deg)"} as React.CSSProperties}>
<path d="M12 2v19M4 13l8 8 8-8" />
</svg>
</button>
</div>
<div className="strip">
<button data-show="9" aria-labelledby="name9" />
<button data-show="5" aria-labelledby="name5" />
<button data-show="16" aria-labelledby="name16" />
<button data-show="21" aria-labelledby="name21" />
<button data-show="17" aria-labelledby="name17" />
<button data-show="4" aria-labelledby="name4" />
<button data-show="6" aria-labelledby="name6" />
<button data-show="29" aria-labelledby="name29" />
<button data-show="3" aria-labelledby="name3" />
<button data-show="1" aria-labelledby="name1" />
</div>
<section id="worksGrid" className="grid" aria-label="Работы ARTALYANS">
<PortfolioCards />
</section>
</div>
<StudioStory />

<ProjectDialog />

</dialog>
  );
}

function PhotoViewer() {
  return (
<dialog id="viewer" aria-label="Просмотр фотографии">
<img alt="" />
<button type="button" className="exit" aria-label="Закрыть" autoFocus>
<svg viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
<path d="m6 6 20 20M26 6 6 26" />
</svg>
</button>
</dialog>
  );
}

function Opening() {
  return (
<div id="opening" role="button" aria-label="Пропустить заставку" tabIndex={0}>
<div id="press">
<div id="pressLogo" />
<img id="tag" alt="РОСПИСИ, ВДОХНОВЛЁННЫЕ РЕАЛЬНЫМИ ИСТОРИЯМИ" />
<div className="tagEN" lang="en">Murals inspired<br />by real stories</div>
</div>
</div>
  );
}

export default function Landing() {
  return (
<>
<noscript>
  <section className="contactFallback">
    <h1>ARTALYANS — роспись стен и фасадов на заказ по России</h1>
    <p>Квартиры, дома, офисы, фасады зданий и промышленные объекты. От эскиза до реализации с точным расчётом и договором.</p>
    <p>Для интерактивного просмотра работ включите JavaScript. Обсудить проект можно по телефону или по электронной почте.</p>
    <p><a href="tel:+79683772770">+7 (968) 377-27-70</a> · <a href="mailto:info@newartalyans.ru">info@newartalyans.ru</a></p>
  </section>
</noscript>
<dialog id="formLayer" aria-label="Связь со студией" />

<Archive />


<PhotoViewer />


<Opening />

<main id="works" aria-label="Галерея работ. Свайп вверх или вниз переключает работу." />
<div id="glimpse" aria-hidden="true" />
<div className="shade" />
<nav aria-label="Перелистывание">
<canvas id="logo" width="556" height="395" role="img" aria-label="Артальянс" />
</nav>
<output className="sr-only" id="pager" aria-live="polite" />
<div className="hint" id="tip" role="status" />
<button type="button" aria-label="Свернуть способы связи" id="number-shield" tabIndex={-1} hidden />
<ContactDock />
<svg width="0" height="0" aria-hidden="true" focusable="false" style={{"position":"absolute","pointerEvents":"none","overflowX":"hidden","overflowY":"hidden"} as React.CSSProperties} xmlns="http://www.w3.org/2000/svg">
<defs>
<filter id="forestClarity" colorInterpolationFilters="sRGB" x="0%" y="0%" width="100%" height="100%">
<feComponentTransfer in="SourceGraphic" result="range">
<feFuncR type="table" tableValues="0 .077 .158 .232 .300 .362 .421 .480 .538 .595 .652 .709 .766 .824 .882 .941 1" />
<feFuncG type="table" tableValues="0 .077 .158 .232 .300 .362 .421 .480 .538 .595 .652 .709 .766 .824 .882 .941 1" />
<feFuncB type="table" tableValues="0 .077 .158 .232 .300 .362 .421 .480 .538 .595 .652 .709 .766 .824 .882 .941 1" />
</feComponentTransfer>
<feGaussianBlur in="range" stdDeviation="0.95" edgeMode="duplicate" result="soft" />
<feComposite in="range" in2="soft" operator="arithmetic" k2="1.48" k3="-0.48" result="lines" />
<feGaussianBlur in="range" stdDeviation="6" edgeMode="duplicate" result="broad" />
<feComposite in="lines" in2="broad" operator="arithmetic" k2="1.14" k3="-0.14" />
</filter>
</defs>
</svg>
<dialog id="zoomStage" aria-label="Очистные сооружения">
<div id="photoRoot" />
</dialog>
<Motion />
</>
  );
}

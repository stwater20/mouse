// Original vector toys. Each one has its own shadow and pose.
const face = (x,y)=>`<g transform="translate(${x} ${y})" stroke="none" fill="#21212a">
<ellipse cx="-16" rx="3.2" ry="5"/><ellipse cx="16" rx="3.2" ry="5"/>
<path d="M-6 4Q0 13 6 4" fill="none" stroke="#21212a" stroke-width="3"/>
<g fill="#ff897b"><ellipse cx="-23" cy="8" rx="6" ry="3.5"/><ellipse cx="23" cy="8" rx="6" ry="3.5"/></g></g>`
const toys=[
['仙人掌',13,39,-7,`
<path fill="#73cf94" d="M55 103V86Q16 88 16 56V45C16 29 38 29 38 45V54Q38 64 55 62V31C55 -2 102 -2 102 31V50Q117 51 117 41V34C117 20 138 20 138 34V48Q138 75 102 75V105Z"/>
<path stroke="#399765" fill="none" d="M69 22Q62 40 68 92M86 18Q94 29 89 91M26 48V56M126 38V45"/>
<path fill="#f58c66" d="M36 100L44 139Q45 146 53 146H104Q112 146 113 139L120 100"/>
<path fill="#ffb18a" d="M40 90H116Q124 90 124 97V103Q124 110 118 110H38Q32 110 32 103V97Q32 90 40 90Z"/>${face(78,125)}
<path d="M72 15Q50 20 54 8Q59 1 67 7Q70 -5 79 3Q85 11 72 15" fill="#ff90bb"/>`],
['吐司',32,48,10,`
<path fill="#e79746" d="M29 70Q9 61 14 38C22 1 130 0 140 39Q146 63 127 72V126Q127 141 112 141H44Q29 141 29 126Z"/>
<path fill="#ffdf94" stroke="none" d="M34 68C-25 11 152 -6 129 56L119 67V123Q119 133 107 133H46Q34 133 34 122Z"/>
<path fill="#fff2cc" stroke="none" d="M44 63C-3 20 148 14 110 62V114Q110 124 100 124H54Q44 124 44 114Z"/>
${face(76,82)}<rect x="58" y="36" width="35" height="24" rx="6" fill="#ffda4a" transform="rotate(-15 76 48)" stroke-width="3"/>`],
['小鴨',50,34,-6,`
<path fill="#ffdb50" d="M35 83C10 32 60 2 94 23Q117 36 110 79Q125 85 141 69C160 157 29 158 18 110Q14 94 35 83Z"/>
<path fill="#ffb536" stroke="none" d="M22 106Q60 155 137 95Q119 141 66 135Q24 132 22 106"/>
<path d="M76 90Q91 102 114 90Q115 111 91 115Q73 118 68 107" fill="#ffe475"/>
<path d="M38 56Q26 61 13 58Q1 74 30 79Q53 80 53 65Q49 57 38 56Z" fill="#ff903f"/>
<ellipse cx="66" cy="51" rx="4" ry="6"/><ellipse stroke="none" fill="#ff9480" cx="79" cy="66" rx="10" ry="5"/>
<path d="M49 34Q57 28 65 28" fill="none" stroke="#fff6ac" stroke-width="6"/>`],
['遊戲手把',68,48,-12,`
<path fill="#ff99ba" d="M6 103L17 56Q23 29 49 35Q75 41 102 35Q128 29 134 56L145 103C150 132 127 137 112 119L99 104H51L38 119C23 137 0 132 6 103Z"/>
<path d="M12 108Q16 132 37 109L48 96H102L117 111Q135 129 139 107" fill="none" stroke="#dc638f" stroke-width="6"/>
<path fill="#655b78" d="M34 54H45V65H56V76H45V87H34V76H23V65H34Z"/>
<circle cx="104" cy="77" r="8" fill="#ffde51"/><circle cx="121" cy="61" r="8" fill="#95e8ee"/>
<path d="M67 56H83" stroke="white"/><g transform="translate(26 29) scale(.65)">${face(75,80)}</g>`],
['牛奶',87,36,8,`
<path fill="#fffaf0" d="M26 49L45 22V7H108V22L128 47V134L104 146H26Z"/>
<path fill="#9dc8ff" d="M26 49H104L108 22H45ZM45 7H108V22H45Z"/>
<path fill="#c7dfff" d="M104 49L108 22L128 47V134L104 146Z"/>
<path fill="#83b4ff" d="M26 110Q45 96 65 109T104 108L128 96V134L104 146H26Z"/>
<path d="M104 109V144M112 55L121 51" fill="none"/>${face(65,76)}
<path fill="white" stroke="none" d="M65 136L55 126C49 118 60 114 65 121C70 114 81 118 75 126Z"/>`]
]

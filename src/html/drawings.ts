// The problem, system and result drawings. Client details are solid bars, because they are withheld.
import { bar, box, cap, rows, u } from './kit';

export const PROBLEM: Record<number, string> = {
  1: box('dk', 0, 56, u(.42), 320, cap(16, 16, 'EMAIL') + bar(16, 48, u(.22), 12, 'mid') + bar(16, 72, u(.3), 4, 'ctl') + rows(16, 112, [u(.34), u(.3), u(.33), u(.18)], 'ctl'))
    + box('md', u(.32), 104, u(.42), 320, cap(16, 16, 'PDF', 'ink') + [48, 88, 128, 168, 208].map(y => bar(16, y, u(.42, -32), 1, 'ink') + bar(16, y + 14, u(.16), 12, 'ink') + bar(u(.28), y + 14, u(.06), 12, 'ink')).join(''))
    + box('ti', u(.66), 24, u(.42), 340, cap(16, 16, 'PDF', 'ink') + bar(16, 48, 64, 64, 'ink') + rows(16, 136, [u(.28), u(.2), u(.3)], 'drk') + bar(16, 208, u(.24), 12, 'ink') + bar(16, 232, u(.16), 12, 'ink')),
  2: ['GMAIL', 'OUTLOOK', 'IMAP', 'WHATSAPP'].map((c, i) => box('dk', u(.25 * i), [80, 32, 112, 56][i], u(.25, -8), 340, cap(12, 16, c)
    + [0, 1, 2, 3].map(k => `<div class="bx ${i === 3 && k % 2 ? 'strong' : 'hair'}" style="left:12px;right:12px;top:${48 + k * 64}px;height:48px">${bar(8, 12, [.5, .4, .55, .35][(k + i) % 4] * 90 + '%', 8, 'mid')}${bar(8, 30, [.6, .65, .5, .6][(k + i) % 4] * 90 + '%', 4, 'ctl')}</div>`).join(''))).join(''),
  3: box('dk nm', 0, 64, '100cqw', 64, '<b class="lite">Example Paper Mill</b>') + box('md nm', u(.06), 144, '100cqw', 64, '<b>EXAMPLE PAPER MILLS</b>') + box('ti nm', u(.02), 224, '100cqw', 64, '<b>Exmple Paper Mill</b>'),
  4: box('ti', 0, 40, u(.52), 340, cap(16, 16, 'WORD', 'ink') + rows(16, 56, [u(.42), u(.38), u(.44), u(.2)], 'drk') + bar(16, 136, u(.46), 48, 'ink') + rows(16, 208, [u(.44), u(.4), u(.3)], 'drk'))
    + box('dk', u(.64), 88, u(.4), 320, cap(16, 16, 'ANOTHER WINDOW') + box('strong', u(.1), 56, u(.24), 40) + box('hair', 16, 112, u(.26), 80, rows(12, 16, [u(.18), u(.2), u(.12)], 'ctl'))),
  5: box('ti', 0, 40, '110cqw', 340, '<b class="inv">INVOICE</b>' + [0, 1, 2].map(i => bar(24, 144 + i * 48, u([.34, .22, .4][i]), 16, 'ink') + bar(u(.68), 144 + i * 48, u([.2, .16, .24][i]), 16, 'ink')).join('')),
};

export const RESULT: Record<number, string> = {
  1: box('ti', 0, 48, u(1, -48), 248, '<b class="so">SALES ORDER</b>' + cap(24, 56, 'Created in CIN7', 'ink body')
    + [104, 144].map((y, i) => bar(24, y - 12, u(1, -96), 1, 'drk') + bar(24, y, u([.36, .28][i]), 16, 'ink') + bar(u(1, -136), y, 64, 16, 'ink')).join('') + box('vd', 0, 184, '100%', 40, cap(24, 12, 'CORRECTED BY A PERSON', 'lit'))),
  2: box('dk', 0, 32, u(.56), 72, rows(16, 20, [u(.44), u(.48), u(.24)], 'mid'))
    + box('lt', u(.26), 120, u(.66), 88, cap(16, 16, 'DRAFT REPLY', 'lit') + rows(16, 48, [u(.56), u(.4)], 'lgt'))
    + box('ti', 0, 224, u(.7), 88, cap(16, 16, 'ACTION ITEM', 'ink') + bar(16, 48, u(.34), 16, 'ink') + bar(u(.46), 48, u(.16), 16, 'ink')),
  3: box('dk', u(.3), 32, u(.62), 56, rows(16, 20, [u(.5), u(.3)], 'mid'))
    + box('ti', 0, 104, u(.92), 208, [.7, .56, .64].map((f, i) => bar(24, 32 + i * 32, u(f), 6, 'drk') + box('vd', u(f, 32), 24 + i * 32, 24, 24, cap(8, 4, String(i + 1), 'lit'))).join('')
      + bar(24, 136, u(.92, -48), 1, 'drk') + [0, 1, 2].map(i => cap(u(.28 * i, 24), 156, 'SOURCE ' + (i + 1), 'ink')).join('')),
  4: box('ti', 0, 32, u(.66), 320, rows(24, 32, [u(.5), u(.54), u(.3)], 'drk') + bar(24, 96, u(.5), 4, 'mid') + bar(24, 98, u(.5), 1, 'ink')
      + box('vd', 12, 120, u(.6), 72, rows(12, 18, [u(.5), u(.46), u(.3)], 'grn')) + rows(24, 216, [u(.54), u(.44), u(.5), u(.24)], 'drk'))
    + bar(u(.62), 155, u(.08), 1, 'grn') + box('lt', u(.7), 112, u(.28), 96, cap(12, 12, 'COMMENT', 'lit') + rows(12, 44, [u(.2), u(.16), u(.1)], 'lgt')),
  5: box('ti', 0, 48, u(1, -48), 248, cap(24, 24, 'PAYMENT LINK', 'ink m') + cap(24, 48, 'Stripe Connect', 'ink body') + bar(24, 96, u(.5), 48, 'ink') + box('vd pay', 24, 176, u(1, -96), 48, 'PAY INVOICE')),
};

// ---- schematics: 700 x 400, shown from 768 px up. `lit` lines carry the light from input to result. ----
const pl = (x: number, y: number, w: number, h: number, label = '', sub = '', kind = 'ob') => `<div class="pl ${kind}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px">${label}${sub ? `<em>${sub}</em>` : ''}</div>`;
const ln = (x: number, y: number, w: number, h = 1, lit = false) => `<i class="ln ${h > w ? 'v' : 'h'}${lit ? ' lit' : ''}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px"></i>`;

export const SCHEMATIC: Record<number, string> = {
  1: ln(152, 104, 24) + ln(152, 184, 24) + ln(176, 104, 1, 81) + ln(176, 144, 24) + ln(268, 64, 1, 48) + ln(268, 176, 1, 104, true) + ln(336, 144, 24) + ln(496, 144, 32) + ln(584, 184, 1, 136) + ln(336, 320, 249)
    + pl(40, 80, 112, 48, 'PO EMAIL') + pl(40, 160, 112, 48, 'PDF') + pl(200, 24, 136, 40, 'PRO FALLBACK') + pl(200, 112, 136, 64, 'EXTRACT', 'Gemini Flash', 'lt')
    + pl(216, 296, 136, 64) + pl(208, 288, 136, 64) + pl(200, 280, 136, 64, '3 ORDERS', 'Most similar', 'lt')
    + pl(360, 112, 136, 64, 'STRUCTURE', 'Strict JSON') + pl(528, 104, 112, 80, 'CIN7', 'Sales order', 'ti') + cap(376, 332, 'HUMAN CORRECTIONS'),
  2: [56, 136, 216, 296].map(y => ln(168, y + 24, 72)).join('') + [24, 96, 168, 240, 312].map((y, i) => ln(328, y + 24, 72, 1, i === 0)).join('')
    + ['GMAIL', 'OUTLOOK', 'IMAP', 'WHATSAPP'].map((t, i) => pl(40, 56 + i * 80, 128, 48, t)).join('') + pl(240, 24, 88, 336, '', '', 'ti')
    + pl(400, 24, 240, 48, 'REPLIES IN YOUR TONE', '', 'lt') + ['THREAD SUMMARIES', 'ACTION ITEMS AS JSON', 'AUTO-LABELING', 'SEMANTIC SEARCH'].map((t, i) => pl(400, 96 + i * 72, 240, 48, t)).join(''),
  3: ln(168, 64, 32) + ln(336, 64, 304, 1, true) + ln(264, 104, 1, 69) + ln(264, 172, 80) + ln(480, 168, 160, 1, true) + ln(408, 208, 1, 69) + ln(408, 276, 80) + ln(624, 272, 16, 1, true) + ln(640, 40, 1, 257, true) + ln(552, 312, 1, 40)
    + pl(40, 40, 128, 48, 'RAW NAME') + pl(200, 24, 136, 80, '1&nbsp; EXACT', 'Same name') + pl(344, 136, 136, 72, '2&nbsp; FUZZY', 'Close spelling') + pl(488, 240, 136, 72, '3&nbsp; EMBEDDING', 'pgvector', 'lt')
    + pl(440, 352, 224, 40, 'NO MATCH: HUMAN REVIEW') + cap(456, 40, 'MATCHED') + cap(40, 344, 'WEEKLY DIGESTS VIA SES\n10-ROLE RBAC'),
  4: ln(248, 164, 72, 1, true) + ln(440, 164, 24) + ln(464, 48, 1, 289) + [48, 144, 240, 336].map(y => ln(464, y, 24)).join('')
    + `<div class="pl ti" style="left:40px;top:24px;width:224px;height:344px">${rows(24, 24, ['176px', '160px', '176px', '96px'], 'drk')}${bar(16, 104, 192, 72, 'ink')}${rows(24, 120, ['176px', '160px', '120px'], 'grn')}${rows(24, 208, ['176px', '168px', '88px'], 'drk')}${rows(24, 280, ['176px', '152px', '120px'], 'drk')}</div>`
    + pl(320, 132, 120, 64, 'CHUNK', 'To the model', 'lt') + ['INLINE EDITS', 'COMMENTS', 'SUMMARIES', 'CHAT'].map((t, i) => pl(488, 24 + i * 96, 152, 48, t)).join(''),
  5: ln(312, 72, 88) + ln(520, 104, 1, 56) + ln(520, 224, 1, 56)
    + `<div class="pl inv5" style="left:40px;top:24px;width:272px;height:344px"><strong>INVOICE</strong>${['Invoice no.', 'Amount', 'Debtor'].map(t => `<span>${t}</span><i></i>`).join('')}<span>Due date</span><em>UNSURE: LEFT BLANK</em></div>`
    + pl(400, 40, 240, 64, 'DEBTOR RECORD', 'Duplicates merged') + pl(400, 160, 240, 64, 'FOLLOW-UP', 'Email and SMS workflows') + pl(400, 280, 240, 64, 'PAYMENT LINK', 'Stripe Connect', 'ti'),
};

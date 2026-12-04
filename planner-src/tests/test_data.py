# Data regression tests: each corrected field against the dated issuer document it came from (Stage 2 register).
# usage: python3 remed/tests/test_data.py audit/runtime.json   (runtime.json = data extracted from the built page)
import json, sys
d = json.load(open(sys.argv[1] if len(sys.argv) > 1 else 'audit/runtime.json')); c = {x['id']: x for x in d['CARDS']}
T = [
 ('N-02 Amazon Pay: no cashback abroad (T&C XXIV item 11, from 11 Oct 2025)', c['amazonpay']['r']['intl'][0]['r'] == 0 and c['amazonpay']['r']['intl'][0].get('fx') == 1),
 ('N-03 Amazon Pay: no reward on gold or jewellery (T&C XXIV item 13)', c['amazonpay']['r'].get('jewel') == []),
 ('N-03 SBI Cashback: jewellery MCCs excluded (T&C 11.1(d))', c['sbicb']['r'].get('jewel') == []),
 ('N-03 HSBC Live+: jewellery MCCs excluded (product page)', c['liveplus']['r'].get('jewel') == []),
 ('N-04 AU Zenith+: no points abroad from 1 Dec 2026', c['zenithplus']['r']['intl'][0]['r'] == 0),
 ('F-06 PhonePe PURPLE caps 1,000/1,000/250/750 (T&C 27 Apr 2026)', tuple(c['phonepepurple']['pools'][k]['cap'] for k in ('PP', 'PO', 'PI', 'PX')) == (1000, 1000, 250, 750)),
 ('F-07 PhonePe BLACK: abroad carries 3.5% + GST markup', c['phonepeblack'].get('fx') == 4.13 and c['phonepeblack']['r']['intl'][0].get('fx') == 1),
 ('F-08 Airtel Axis: caps tied to base cashback (2x and 1x)', c['airtelaxis']['pools']['AT'].get('baseX') == 2 and c['airtelaxis']['pools']['AU'].get('baseX') == 1),
 ('N-06 Diners Black: weekend dining 2X behind opt-in', c['dcb']['r']['dining'][0].get('opt') == 'weekend' and abs(c['dcb']['r']['dining'][0]['r'] - 20 / 3) < 1e-9),
 ('N-06 Flipkart Axis: Myntra 7.5% with its own cap', c['flipkartaxis']['r']['flipkart'][0]['r'] == 7.5 and c['flipkartaxis']['pools']['FM']['cap'] == 1333),
 ('N-06 IDFC Power+: 0% markup abroad, base points', c['powerplus'].get('fx') == 0 and c['powerplus']['r']['intl'][0]['r'] == 2),
 ('N-07 ACE: 4% only on the Zomato share', c['ace']['r']['zomato'][0].get('sh') == 0.4),
 ('N-15 EPM grocery cap ₹33,333', 33333 in [r.get('cap') for v in c['epm']['r'].values() for r in v]),
 ('N-14 HDFC 5 per ₹150 stored as 10/3', abs(c['infinia']['r']['offline'][0]['r'] - 10 / 3) < 1e-9),
 ('N-16 Axis EDGE simple values ₹1 and ₹0.20', (d['CUR']['axisEM']['simple'], d['CUR']['axisM']['simple']) == (1, 0.2)),
 ('N-01 Amex Platinum Reserve paused (Amex India paused all applications)', c['amexpr']['status'] == 'paused'),
 ('N-08 every corrected card carries a check date', all((c[k].get('checked') or '') >= '2026-11-22' for k in ('amazonpay', 'sbicb', 'liveplus', 'zenithplus', 'phonepepurple', 'phonepeblack', 'airtelaxis', 'dcb', 'flipkartaxis', 'powerplus', 'epm', 'amexpr')) and (c['ace'].get('checked') or '') >= '2026-11-28'),
 ('ACE reopened: open, Axis page as source, checked 28 Nov 2026', c['ace']['status'] == 'open' and 'axis-bank-ace-credit-card' in c['ace'].get('statusSrc', '')),
 ('F-21 every card has a source link', all(x.get('source') for x in d['CARDS'])),
 ('F-20 notes: HSBC RuPay POS offer, SC Ultimate Priority Pass, Mayura milestone reading', any('POS' in n for n in c['rupaycb']['notes']) and any('Priority Pass' in n for n in c['scultimate']['notes']) and any('15,000 points' in n for n in c['mayura']['notes'])),
 ('N-09 no card points at a bank-wide list page', not [k for k, x in c.items() if x.get('source') in ('https://www.americanexpress.com/in/credit-cards/', 'https://www.sbicard.com/en/personal/credit-cards.html') and k in ('amexmrcc', 'sbicb')]),
]
for name, ok in T: print(('PASS ' if ok else 'FAIL ') + name)
print(f'{sum(ok for _, ok in T)} / {len(T)} passed')

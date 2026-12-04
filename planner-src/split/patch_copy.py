# Privacy and data-flow wording after the optimiser moved to the server. Each replacement must match the stated count.
import sys
def run(p,reps):
    s=open(p,encoding='utf8').read()
    for a,b,*c in reps:
        n=s.count(a); want=c[0] if c else 1
        if n!=want: sys.exit(f'FAIL {p} ({n}x, want {want}): {a[:100]!r}')
        s=s.replace(a,b)
    open(p,'w',encoding='utf8').write(s)
SRV="To work out your best cards, your spends, the cards you hold and your plan settings go to VybeMoney's server, which returns the result and does not save them."
run('ui.b.js',[
 ('Fills in typical spends you can change. Nothing is sent anywhere.','Fills in typical spends you can change.'),
 ('Never the full card number. Everything stays in this browser.','Never the full card number. Bill dates and vouchers are saved only in this browser.'),
 ('It all stays in your browser.', 'Reminders and vouchers are saved only in your browser.'),
 ('"Your cards, spends, reminders and settings are saved only in this browser; there is no sign-in or bank login, and this chat is not saved.',
  '"Your cards, spends, reminders and settings are saved in this browser; there is no sign-in or bank login, and this chat is not saved. '+SRV),
 ("<p><b>Saved only in this browser:</b> your cards, spends, reminders, vouchers and settings. There is no sign-in or bank login. This chat is not saved; it disappears when you reload.</p>",
  "<p><b>Saved in this browser:</b> your cards, spends, reminders, vouchers and settings. There is no sign-in or bank login. This chat is not saved; it disappears when you reload.</p>\\n<p><b>Working out your plan:</b> "+SRV.replace("'","\\'")+"</p>"),
 ('"No sign-in and no bank login. We never ask for card numbers.", "Your cards, spends and settings are saved only in this browser (local storage). Clear them any time in Settings.",',
  '"No sign-in and no bank login. We never ask for card numbers.", "Your cards, spends and settings are saved in this browser (local storage). Clear them any time in Settings.", "'+SRV+' Bill dates, card endings and vouchers are not sent.", "The card data and the planner\'s engine are served by VybeMoney\'s server for use on this site only. Each page load gets a short reference so copies can be traced.",'),
 ('Your cards and spends are saved in your browser; only Ask Rupi and flight search send what they need to answer."',
  'Your cards and spends are saved in your browser. To work out your best cards, your spends and card list go to VybeMoney\'s server, which does not save them; Ask Rupi and flight search also send what they need to answer."'),
 ('No card numbers, no bank login. Everything stays in this browser. No credit card yet?','No card numbers, no bank login. Your choices are saved in this browser. No credit card yet?'),
 ('We count simple events (for example, \\"setup finished\\" or \\"apply clicked\\")','We count simple events (for example, \\"setup finished\\" or \\"apply clicked\\")',0),
])
run('shell.html',[
 ('Runs in the browser with no sign-in.','Free, with no sign-in.'),
 ('Your cards and spends are saved in your browser; only Ask Rupi and flight search send what they need to answer."',
  'Your cards and spends are saved in your browser. To work out your best cards, your spends and card list go to VybeMoney\'s server, which does not save them; Ask Rupi and flight search also send what they need to answer."'),
])
print('copy ok')

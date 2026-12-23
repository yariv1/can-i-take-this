p='airline_medication_b10.js'
s=open(p,encoding='utf8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:50])
    s=s.replace(a,b)
rep("""'Aegean: Baggage allowance FAQ', 'Can I carry medicine in my personal item or carry-on bag?'];
    add({
      slug: 'aegean'""", """'Aegean: Baggage allowance FAQ', 'Can I carry medicine in my personal item or carry-on bag?'];
    const P2 = ['https://en.aegeanair.com/travel-info/travelling-with-aegean/special-assistance/traveling-with-people-with-special-needs/extra-details/', 'Aegean: Special assistance, medical cases and MEDIF', 'Medical clearance'];
    add({
      slug: 'aegean'""")
rep("""        gap('needles', 'Insulin & syringes', 'x', 'Needles, syringes, injections', P, 'Aegean', 'needles and syringes'),
        gap('cold', 'Cold medication', 'x', 'Medication that must stay cold', P, 'Aegean', 'keeping medication cold'),
        ab(P)
      ],
      faq: [
        ['Can I carry medicine in my carry-on on Aegean?'""", """        gap('needles', 'Insulin & syringes', 'x', 'Needles, syringes, injections', P, 'Aegean', 'needles and syringes'),
        gap('cold', 'Cold medication', 'x', 'Medication that must stay cold', P, 'Aegean', 'keeping medication cold'),
        card('clearance', 'Treatment during the flight', 'warn', 'Medical clearance (MEDIF)', 'Oxygen, respirator, infusions', 'Aegean treats a passenger who depends on oxygen, a respirator, an incubator or infusions during the flight as a medical case that needs clearance from its Medical Department.', [
          'Aegean: the Medical Information Form (MEDIF) is completed by your attending physician, so Aegean\\'s medical advisers can decide whether and under what conditions you may fly.',
          'Aegean: its Medical Department may overrule your own physician, and medical cases must always travel with an escort (not under 15 years old).',
          'Aegean: you also count as a medical case if you travel earlier than 6 months after a heart attack or stroke.'
        ], [P2]),
        ab(P)
      ],
      faq: [
        ['Do I need a MEDIF form to fly with Aegean?', 'If you depend on oxygen, a respirator, an incubator or infusions during the flight, or fly within 6 months of a heart attack or stroke, Aegean treats you as a medical case: your physician completes a MEDIF and Aegean\\'s Medical Department decides, and it may overrule your physician.'],
        ['Can I carry medicine in my carry-on on Aegean?'""")
open(p,'w',encoding='utf8').write(s)

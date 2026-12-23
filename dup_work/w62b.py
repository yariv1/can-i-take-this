p='airline_wifi.js'
L=open(p,encoding='utf8').read().split('\n')
assert L[487]=='  });'
L[487]='  }); };'
s='\n'.join(L)
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:60])
    s=s.replace(a,b)
rep(r"""'Yes for Atmos Rewards members: on Starlink-equipped aircraft inflight Wi-Fi is complimentary thanks to T-Mobile, and enrollment in Atmos Rewards is free. The release does not say what other guests pay.'""",
r"""H ? 'It is free if you are an Atmos Rewards member (joining costs nothing) and your plane has Starlink: T-Mobile covers the cost. For everyone else the release gives no price.' : 'Yes for Atmos Rewards members: on Starlink-equipped aircraft inflight Wi-Fi is complimentary thanks to T-Mobile, and enrollment in Atmos Rewards is free. The release does not say what other guests pay.'""")
rep(r"""'The release says that from June on select flights and on all flights by mid-July, guests need Atmos Rewards to access the complimentary Starlink Wi-Fi. Guests under 18 can connect free by entering their reservation details.'""",
r"""H ? 'Yes for the free service: membership is needed on select flights since June and on all flights from mid-July. Passengers under 18 skip that and connect free with their reservation details.' : 'The release says that from June on select flights and on all flights by mid-July, guests need Atmos Rewards to access the complimentary Starlink Wi-Fi. Guests under 18 can connect free by entering their reservation details.'""")
open(p,'w',encoding='utf8').write(s)

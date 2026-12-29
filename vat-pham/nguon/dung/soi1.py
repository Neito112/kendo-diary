from kb import *; import men,sys
reset(); o=men.build('ban'); o.rotation_euler=(-.17,0,0); floor(-22.6,(.80,.86,.95)); lights(.5,bgs=.6)
render('ren/men_soi.png',cam((-.62,-.93,.44),(.0,-.01,-.045),66),1000,845,40,exp=.35)

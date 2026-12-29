import sys; sys.path.insert(0,'/home/user/k'); from bogu import *
khan_tex(); reset(); r=dress('nam'); K=keikogi(r); H=hakama(r); o=do_(r); 
A=getco(K[0][1]); t=cKDTree(A)
for n,V in(('eo',getco([x for g,x in H if g=='eo'][0])),('do',getco(o))):
    V=V[(V[:,1]>5)&(V[:,2]>r['do']['z0']+2)]; 
    print(n,len(V)); cy=A[:,1].mean()
    d,i=t.query(V); s=((V-A[i])@np.array([0,1,0])); print(np.percentile(s,[0,10,25,50,75,100]).round(2),np.percentile(V[:,2],[0,50,100]).round(1))

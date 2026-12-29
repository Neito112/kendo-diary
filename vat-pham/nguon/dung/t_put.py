from kb import *
def put(s,g,h,tsuka=37.5):
    from mathutils import Matrix
    z=h; y=nrmz(np.array([0,0,1.])-z[2]*z); x=np.cross(y,z); o=g+h*(tsuka-4.2); M=np.eye(4); M[:3,:3]=np.stack([x,y,z],-1); M[:3,3]=o*.01; s.matrix_world=Matrix(M.tolist())

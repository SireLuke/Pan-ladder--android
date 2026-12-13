package org.pan.parallax;
import java.util.ArrayList;
import java.util.List;

/** Doubled coordinates: squared norm 8, adjacency dot product 4. */
final class Geometry {
    static final double GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));
    static int[][] roots() {
        List<int[]> roots = new ArrayList<>();
        for (int i=0;i<8;i++) for(int j=i+1;j<8;j++)
            for(int a=-2;a<=2;a+=4) for(int b=-2;b<=2;b+=4) {
                int[] r=new int[8]; r[i]=a; r[j]=b; roots.add(r);
            }
        for(int mask=0;mask<256;mask++) if((Integer.bitCount(mask)&1)==0) {
            int[] r=new int[8];
            for(int j=0;j<8;j++) r[j]=((mask>>j)&1)==0?1:-1;
            roots.add(r);
        }
        return roots.toArray(new int[0][]);
    }
    static int dot(int[] a,int[] b) {
        int d=0; for(int k=0;k<8;k++) d+=a[k]*b[k]; return d;
    }
    static int[][] edges(int[][] r) {
        List<int[]> edges=new ArrayList<>();
        for(int i=0;i<r.length;i++) for(int j=i+1;j<r.length;j++)
            if(dot(r[i],r[j])==4) edges.add(new int[]{i,j});
        return edges.toArray(new int[0][]);
    }
}

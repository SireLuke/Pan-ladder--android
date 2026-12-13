package org.pan.parallax;
import org.junit.Test;
import java.util.*;
import static org.junit.Assert.*;
public class GeometryTest {
    @Test public void exactRootGraph(){
        int[][] r=Geometry.roots(); assertEquals(240,r.length);
        Set<String> unique=new HashSet<>();
        for(int[] v:r){assertEquals(8,Geometry.dot(v,v));unique.add(Arrays.toString(v));}
        assertEquals(240,unique.size());
        int[][] e=Geometry.edges(r);assertEquals(6720,e.length);
        int[] degrees=new int[240];
        for(int[] pair:e){assertTrue(pair[0]<pair[1]);assertEquals(4,Geometry.dot(r[pair[0]],r[pair[1]]));degrees[pair[0]]++;degrees[pair[1]]++;}
        for(int d:degrees)assertEquals(56,d);
    }
    @Test public void goldenAngle(){assertEquals(137.50776405,Math.toDegrees(Geometry.GOLDEN_ANGLE),1e-7);}
}

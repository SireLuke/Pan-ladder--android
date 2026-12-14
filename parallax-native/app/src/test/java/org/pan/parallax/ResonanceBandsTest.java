package org.pan.parallax;
import org.junit.Test;
import static org.junit.Assert.*;

public class ResonanceBandsTest {
    @Test public void fftBandsSeparateAndIgnoreDcNyquist(){
        byte[] fft=new byte[1024]; ResonanceBands b=new ResonanceBands();
        fft[0]=127;fft[1]=127;b.update(fft,48000000,.25);
        assertEquals(0f,b.bass,0f);assertEquals(0f,b.mid,0f);assertEquals(0f,b.treble,0f);
        fft[2*3]=-128; b.update(fft,48000000,.25);
        assertTrue(b.bass>.8f);assertEquals(0f,b.mid,0f);assertEquals(0f,b.treble,0f);
        b.reset();fft[2*3]=0;fft[2*20]=100;b.update(fft,48000000,.25);
        assertEquals(0f,b.bass,0f);assertTrue(b.mid>.5f);assertEquals(0f,b.treble,0f);
        b.reset();fft[2*20]=0;fft[2*100]=100;b.update(fft,48000000,.25);
        assertEquals(0f,b.mid,0f);assertTrue(b.treble>.5f);
    }
    @Test public void silenceDecaysAndValuesStayBounded(){
        ResonanceBands b=new ResonanceBands(); b.approach(5,5,5,.25);
        assertTrue(b.bass<=1); float before=b.bass;
        b.update(null,0,.25);assertTrue(b.bass<before);
        for(int i=0;i<40;i++)b.update(null,0,.25);
        assertTrue(b.bass<.001f);b.reset();assertEquals(0f,b.bass,0f);
    }
    @Test public void syntheticDemoIsBounded(){
        ResonanceBands b=new ResonanceBands();
        for(int i=0;i<100;i++){b.demo(i*.05,.05);assertTrue(b.bass>=0&&b.bass<=1);assertTrue(b.mid>=0&&b.mid<=1);assertTrue(b.treble>=0&&b.treble<=1);}
    }
}

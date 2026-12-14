package org.pan.parallax;

/** Pure FFT-to-envelope mapping. No Android dependencies or retained audio. */
final class ResonanceBands {
    float bass, mid, treble;
    static float clamp(float v) { return Math.max(0f, Math.min(1f, v)); }
    void reset() { bass=mid=treble=0; }
    void update(byte[] fft, int sampleRateMilliHz, double dt) {
        float low=0, middle=0, high=0;
        if (fft!=null && fft.length>=4 && sampleRateMilliHz>0) {
            double hzPerBin=sampleRateMilliHz/1000.0/fft.length;
            // Skip DC and packed Nyquist byte; remaining entries are signed complex pairs.
            for (int k=1;k<fft.length/2;k++) {
                double hz=k*hzPerBin;
                float level=clamp((float)Math.hypot(fft[2*k],fft[2*k+1])/128f);
                if (hz<250) low=Math.max(low,level);
                else if (hz<2000) middle=Math.max(middle,level);
                else if (hz<16000) high=Math.max(high,level);
            }
        }
        approach(low,middle,high,dt);
    }
    void approach(float low,float middle,float high,double dt) {
        bass=smooth(bass,clamp(low),dt);
        mid=smooth(mid,clamp(middle),dt);
        treble=smooth(treble,clamp(high),dt);
    }
    private static float smooth(float from,float to,double dt) {
        double time=Math.max(0,Math.min(.25,dt));
        double tau=to>from?.09:.35;
        return clamp((float)(from+(to-from)*(1-Math.exp(-time/tau))));
    }
    void demo(double t,double dt) {
        approach((float)Math.pow(.5+.5*Math.sin(t*2*Math.PI*1.8),4),
            (float)(.35+.25*Math.sin(t*2*Math.PI*.6)),
            (float)Math.pow(.5+.5*Math.sin(t*2*Math.PI*3.6),6),dt);
    }
}

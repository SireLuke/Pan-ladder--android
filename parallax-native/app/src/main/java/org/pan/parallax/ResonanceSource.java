package org.pan.parallax;

import android.Manifest;
import android.content.Context;
import android.content.pm.PackageManager;
import android.media.audiofx.Visualizer;
import android.util.Log;

/** Optional output-mix FFT. Never opens the microphone or records PCM. */
final class ResonanceSource {
    private Visualizer visualizer;
    private byte[] fft;
    private int sampleRate;
    boolean start(Context context) {
        close();
        if (context.checkSelfPermission(Manifest.permission.RECORD_AUDIO)!=PackageManager.PERMISSION_GRANTED)
            return false;
        try {
            visualizer=new Visualizer(0);
            int[] range=Visualizer.getCaptureSizeRange();
            int size=Math.max(range[0],Math.min(1024,range[1]));
            if(visualizer.setCaptureSize(size)!=Visualizer.SUCCESS ||
                visualizer.setScalingMode(Visualizer.SCALING_MODE_AS_PLAYED)!=Visualizer.SUCCESS)
                throw new IllegalStateException("FFT configuration unavailable");
            fft=new byte[size];
            sampleRate=visualizer.getSamplingRate();
            if(sampleRate<=0 || visualizer.setEnabled(true)!=Visualizer.SUCCESS)
                throw new IllegalStateException("FFT enable unavailable");
            return true;
        } catch(RuntimeException e) {
            Log.w("PANResonance","Output mix unavailable: "+e.getClass().getSimpleName());
            close(); return false;
        }
    }
    void sample(Context context,ResonanceBands bands,double dt) {
        if(visualizer!=null) {
            try {
                if(context.checkSelfPermission(Manifest.permission.RECORD_AUDIO)!=PackageManager.PERMISSION_GRANTED
                    || visualizer.getFft(fft)!=Visualizer.SUCCESS) {
                    close();
                } else {
                    bands.update(fft,sampleRate,dt); return;
                }
            } catch(RuntimeException e) { close(); }
        }
        // Unsupported or denied audio never silently becomes a fabricated music signal.
        bands.approach(0,0,0,dt);
    }
    void close() {
        if(visualizer!=null) {
            try { visualizer.setEnabled(false); } catch(RuntimeException ignored) {}
            try { visualizer.release(); } catch(RuntimeException ignored) {}
        }
        visualizer=null;fft=null;sampleRate=0;
    }
}

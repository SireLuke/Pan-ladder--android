package org.pan.parallax;
import android.content.*;
import android.graphics.Canvas;
import android.hardware.*;
import android.os.*;
import android.service.wallpaper.WallpaperService;
import android.view.*;

public final class ParallaxWallpaper extends WallpaperService {
    @Override public Engine onCreateEngine(){return new MotionEngine();}
    private final class MotionEngine extends Engine implements SensorEventListener, SharedPreferences.OnSharedPreferenceChangeListener {
        private final Handler handler=new Handler(Looper.getMainLooper());
        private final SceneRenderer renderer=new SceneRenderer();
        private final ResonanceSource resonance=new ResonanceSource();
        private final ResonanceBands bands=new ResonanceBands();
        private double demoTime, sampleElapsed;
        private final Runnable tick=this::draw;
        private SharedPreferences prefs;
        private SensorManager sensors;
        private Sensor tilt;
        private boolean visible, surfaceReady, listening;
        private float x,y,tx,ty, touchX,touchY, pulse;
        private double phase;
        private long last;
        @Override public void onCreate(SurfaceHolder holder){
            super.onCreate(holder);
            prefs=getSharedPreferences("parallax",MODE_PRIVATE);
            prefs.registerOnSharedPreferenceChangeListener(this);
            sensors=(SensorManager)getSystemService(SENSOR_SERVICE);
            if(sensors!=null){
                tilt=sensors.getDefaultSensor(Sensor.TYPE_GRAVITY);
                if(tilt==null)tilt=sensors.getDefaultSensor(Sensor.TYPE_ACCELEROMETER);
            }
            setTouchEventsEnabled(true);
        }
        private void stop(){
            handler.removeCallbacks(tick);
            if(listening && sensors!=null)sensors.unregisterListener(this);
            listening=false;last=0;
            resonance.close();bands.reset();demoTime=sampleElapsed=0;
        }
        private void restart(){
            stop();
            if(!visible||!surfaceReady)return;
            if(!prefs.getBoolean("reduced",false)&&prefs.getInt("depth",50)>0&&tilt!=null)
                listening=sensors.registerListener(this,tilt,SensorManager.SENSOR_DELAY_GAME);
            if(!prefs.getBoolean("reduced",false)&&prefs.getInt("resonance",0)==1)
                resonance.start(ParallaxWallpaper.this);
            handler.post(tick);
        }
        @Override public void onVisibilityChanged(boolean v){visible=v;restart();}
        @Override public void onSurfaceCreated(SurfaceHolder h){super.onSurfaceCreated(h);surfaceReady=true;restart();}
        @Override public void onSurfaceChanged(SurfaceHolder h,int format,int width,int height){
            super.onSurfaceChanged(h,format,width,height);surfaceReady=true;restart();
        }
        @Override public void onSurfaceDestroyed(SurfaceHolder h){surfaceReady=false;stop();super.onSurfaceDestroyed(h);}
        @Override public void onDestroy(){visible=false;surfaceReady=false;stop();if(prefs!=null)prefs.unregisterOnSharedPreferenceChangeListener(this);super.onDestroy();}
        @Override public void onSharedPreferenceChanged(SharedPreferences p,String key){restart();}
        @Override public void onSensorChanged(SensorEvent e){
            tx=Math.max(-1,Math.min(1,-e.values[0]/9.81f));
            ty=Math.max(-1,Math.min(1,e.values[1]/9.81f));
        }
        @Override public void onAccuracyChanged(Sensor s,int a){}
        @Override public void onTouchEvent(MotionEvent e){
            if(e.getActionMasked()==MotionEvent.ACTION_DOWN&&!prefs.getBoolean("reduced",false)){
                touchX=e.getX();touchY=e.getY();pulse=1;
            }
            super.onTouchEvent(e);
        }
        private void draw(){
            if(!visible||!surfaceReady)return;
            boolean reduced=prefs.getBoolean("reduced",false);
            long now=SystemClock.uptimeMillis();
            double dt=last==0?0:Math.min(.1,(now-last)/1000.0);last=now;
            float depth=Math.max(0,Math.min(100,prefs.getInt("depth",50)))/100f;
            x+=(tx-x)*.12f;y+=(ty-y)*.12f;
            int mode=reduced?0:prefs.getInt("resonance",0);
            float intensity=Math.max(0,Math.min(100,prefs.getInt("resonanceIntensity",50)))/100f;
            if(mode==1){
                sampleElapsed+=dt;
                if(sampleElapsed>=.04){resonance.sample(ParallaxWallpaper.this,bands,sampleElapsed);sampleElapsed=0;}
            } else if(mode==2){demoTime+=dt;bands.demo(demoTime,dt);}
            else bands.reset();
            float bass=bands.bass*intensity,mid=bands.mid*intensity,treble=bands.treble*intensity;
            if(!reduced)phase+=dt*Math.max(0,Math.min(100,prefs.getInt("speed",50)))/50.0*(1+.8*bass+.4*mid);
            pulse=reduced?0:Math.max(0,pulse-(float)dt);
            SurfaceHolder holder=getSurfaceHolder();Canvas c=null;
            try{
                if(holder.getSurface().isValid()){
                    c=holder.lockCanvas();
                    if(c!=null) renderer.draw(c,prefs.getInt("scene",0),prefs.getInt("palette",0),
                        phase,reduced?0:x*depth,reduced?0:y*depth,touchX,touchY,pulse,bass,mid,treble);
                }
            }catch(IllegalArgumentException|IllegalStateException ignored){
                // Surface can disappear during a launcher transition.
            }finally{if(c!=null)try{holder.unlockCanvasAndPost(c);}catch(IllegalArgumentException|IllegalStateException ignored){}}
            if(visible&&surfaceReady&&!reduced){
                int[] rates={15,30,60};int fps=rates[Math.max(0,Math.min(2,prefs.getInt("fps",1)))];
                handler.postDelayed(tick,Math.max(1,1000/fps-(SystemClock.uptimeMillis()-now)));
            }
        }
    }
}

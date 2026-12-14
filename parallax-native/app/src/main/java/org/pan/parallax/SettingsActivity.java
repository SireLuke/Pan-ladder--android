package org.pan.parallax;
import android.app.Activity;
import android.app.WallpaperManager;
import android.content.*;
import android.os.Bundle;
import android.view.*;
import android.widget.*;

public final class SettingsActivity extends Activity {
    private SharedPreferences prefs;
    private LinearLayout panel;
    @Override public void onCreate(Bundle state) {
        super.onCreate(state);
        prefs=getSharedPreferences("parallax",MODE_PRIVATE);
        ScrollView scroll=new ScrollView(this);
        scroll.setFillViewport(true);
        panel=new LinearLayout(this); panel.setOrientation(LinearLayout.VERTICAL);
        panel.setPadding(dp(22),dp(28),dp(22),dp(24));
        panel.setBackgroundColor(0xff07120e);
        scroll.addView(panel); setContentView(scroll);
        if(android.os.Build.VERSION.SDK_INT>=35) panel.setOnApplyWindowInsetsListener((v,insets)->{
            android.graphics.Insets bars=insets.getInsets(WindowInsets.Type.systemBars());
            v.setPadding(dp(22)+bars.left,dp(28)+bars.top,dp(22)+bars.right,dp(24)+bars.bottom);
            return insets;
        });
        label("PAN PARALLAX 3D",28);
        label("Geometry in Motion • alpha",16);
        choice("Environment","scene",new String[]{"Quantum Hallway","Fractal Temple","E8 Reactor","Golden Spiral"},0);
        choice("Palette","palette",new String[]{"Emerald / violet","Ultraviolet / gold","Ice / cyan"},0);
        choice("Frame-rate limit","fps",new String[]{"15 fps • saver","30 fps • balanced","60 fps • maximum"},1);
        slider("Animation speed","speed",50);
        slider("Parallax depth","depth",50);
        label("PAN Resonance • audio-reactive geometry",20);
        choice("Resonance source","resonance",new String[]{"Off","Live output mix (experimental)","Demo pulse (synthetic)"},0);
        slider("Resonance intensity","resonanceIntensity",50);
        Button audio=new Button(this); audio.setText("Grant live audio permission"); audio.setMinHeight(dp(48));
        audio.setOnClickListener(v->{
            if(checkSelfPermission(android.Manifest.permission.RECORD_AUDIO)==android.content.pm.PackageManager.PERMISSION_GRANTED)
                Toast.makeText(this,"Audio permission already granted. Select Live output mix.",Toast.LENGTH_LONG).show();
            else requestPermissions(new String[]{android.Manifest.permission.RECORD_AUDIO},71);
        }); panel.addView(audio);
        label("Live mode uses Android's output-mix FFT, which requires audio permission. It may be silent on some devices or players. No microphone input, recording or upload. Demo pulse is synthetic. Reduced motion disables resonance.",14);
        Switch motion=new Switch(this); motion.setText("Reduced motion"); motion.setMinHeight(dp(48));
        motion.setChecked(prefs.getBoolean("reduced",false));
        motion.setOnCheckedChangeListener((v,b)->prefs.edit().putBoolean("reduced",b).apply());
        panel.addView(motion);
        Button apply=new Button(this); apply.setText("Preview / apply live wallpaper"); apply.setMinHeight(dp(56));
        apply.setOnClickListener(v->{
            Intent i=new Intent(WallpaperManager.ACTION_CHANGE_LIVE_WALLPAPER);
            i.putExtra(WallpaperManager.EXTRA_LIVE_WALLPAPER_COMPONENT,
                new ComponentName(this,ParallaxWallpaper.class));
            try { startActivity(i); } catch(ActivityNotFoundException | SecurityException e) {
                Toast.makeText(this,"Live wallpaper picker is unavailable on this device.",Toast.LENGTH_LONG).show();
            }
        }); panel.addView(apply);
        label("Offline. No accounts, ads, analytics or network permission. This build is a live wallpaper, not a launcher.",15);
    }
    private int dp(int n){return Math.round(n*getResources().getDisplayMetrics().density);}
    private void label(String s,int size){TextView t=new TextView(this);t.setText(s);t.setTextSize(size);t.setTextColor(0xffe2fff1);t.setPadding(0,dp(10),0,dp(8));panel.addView(t);}
    private void choice(String title,String key,String[] choices,int def) {
        label(title,16); Spinner s=new Spinner(this);s.setContentDescription(title);s.setMinimumHeight(dp(48));
        ArrayAdapter<String> a=new ArrayAdapter<>(this,android.R.layout.simple_spinner_item,choices);
        a.setDropDownViewResource(android.R.layout.simple_spinner_dropdown_item);s.setAdapter(a);
        s.setSelection(Math.max(0,Math.min(choices.length-1,prefs.getInt(key,def))));
        s.setOnItemSelectedListener(new android.widget.AdapterView.OnItemSelectedListener(){
            public void onItemSelected(AdapterView<?> p,View v,int pos,long id){prefs.edit().putInt(key,pos).apply();}
            public void onNothingSelected(AdapterView<?> p){}
        });panel.addView(s);
    }
    private void slider(String title,String key,int def) {
        TextView value=new TextView(this);value.setTextColor(0xffe2fff1);value.setTextSize(16);panel.addView(value);
        SeekBar s=new SeekBar(this);s.setMax(100);s.setMinimumHeight(dp(48));s.setContentDescription(title);
        s.setProgress(prefs.getInt(key,def));value.setText(title+": "+s.getProgress()+"%");
        s.setOnSeekBarChangeListener(new SeekBar.OnSeekBarChangeListener(){
            public void onProgressChanged(SeekBar b,int n,boolean user){value.setText(title+": "+n+"%");if(user)prefs.edit().putInt(key,n).apply();}
            public void onStartTrackingTouch(SeekBar b){}
            public void onStopTrackingTouch(SeekBar b){}
        });panel.addView(s);
    }
}

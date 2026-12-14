package org.pan.parallax;
import android.graphics.*;
/** Procedural perspective prototype; Canvas, not a GPU mesh/material engine. */
final class SceneRenderer {
    private final Paint p=new Paint(Paint.ANTI_ALIAS_FLAG);
    private final Path path=new Path();
    private final int[][] roots=Geometry.roots(),edges=Geometry.edges(roots);
    private final float[] px=new float[roots.length],py=new float[roots.length];
    private final float[] lines=new float[edges.length*4];
    private static final int[][] PALETTES={{0xff10e68e,0xffae54ff,0xffffce72},{0xffb573ff,0xffed75c0,0xffffc85a},{0xff6ae8ff,0xff5268ff,0xffd5f9ff}};
    private int primary,secondary,gold;
    private void stroke(int color,float width,int alpha){
        p.setShader(null);p.setStyle(Paint.Style.STROKE);p.setStrokeWidth(width);p.setColor(color);p.setAlpha(alpha);
    }
    private void fill(int color,int alpha){
        p.setShader(null);p.setStyle(Paint.Style.FILL);p.setColor(color);p.setAlpha(alpha);
    }
    void draw(Canvas c,int scene,int palette,double t,float tiltX,float tiltY,float touchX,float touchY,float pulse,float bass,float mid,float treble){
        int[] colors=PALETTES[Math.max(0,Math.min(PALETTES.length-1,palette))];
        primary=blend(colors[0],colors[1],mid*.45f);secondary=blend(colors[1],colors[2],treble*.35f);gold=colors[2];
        float w=c.getWidth(),h=c.getHeight(),s=Math.min(w,h);
        c.drawColor(0xff020805);
        float cx=w*.5f,cy=h*.45f;
        fill(primary,255);
        p.setShader(new RadialGradient(cx,cy,s*.85f,new int[]{0xff123829,0xff07150f,0xff020805},null,Shader.TileMode.CLAMP));
        c.drawRect(0,0,w,h,p);p.setShader(null);
        // Audio changes the actual scene coordinates, not only its background.
        c.save();c.scale(1+.16f*bass,1+.16f*bass,cx,cy);c.rotate(5*mid,cx,cy);
        if(scene==1) corridor(c,cx,cy,s,t,tiltX,tiltY,true);
        else if(scene==2) lattice(c,cx,cy,s,t,tiltX,tiltY);
        else if(scene==3) spiral(c,cx,cy,s,t,tiltX,tiltY);
        else corridor(c,cx,cy,s,t,tiltX,tiltY,false);
        c.restore();
        for(int i=0;i<64;i++){
            double a=i*Geometry.GOLDEN_ANGLE+t*.025;
            float r=s*(.15f+(i%17)/17f*.8f);
            fill(i%5==0?gold:primary,55+i%4*28+(int)(treble*50));
            c.drawCircle(cx+(float)Math.cos(a)*r+tiltX*r*.12f,
                cy+(float)Math.sin(a)*r*1.5f+tiltY*r*.12f,1+s*.0015f*(1+treble),p);
        }
        if(pulse>0){
            stroke(gold,2+s*.002f,(int)(pulse*180));
            c.drawCircle(touchX,touchY,(1-pulse)*s*.35f+5,p);
        }
    }
    private static int blend(int a,int b,float f){
        return Color.rgb(Math.round(Color.red(a)+(Color.red(b)-Color.red(a))*f),
            Math.round(Color.green(a)+(Color.green(b)-Color.green(a))*f),
            Math.round(Color.blue(a)+(Color.blue(b)-Color.blue(a))*f));
    }
    private void corridor(Canvas c,float cx,float cy,float s,double t,float x,float y,boolean temple){
        float vx=cx+x*s*.16f,vy=cy+y*s*.12f;
        int n=temple?8:6;
        for(int i=23;i>=0;i--){
            double z=.55+(i+1-(t*.45%1))*.35;
            float r=(float)(s*.95/z);
            float ox=vx-x*r*.1f,oy=vy-y*r*.1f;
            path.reset();
            for(int j=0;j<n;j++){
                double a=2*Math.PI*j/n-Math.PI/2+(temple?0:.07*Math.sin(t*.3+z));
                float xx=ox+(float)Math.cos(a)*r;
                float yy=oy+(float)Math.sin(a)*r*(temple?1.55f:1.25f);
                if(j==0)path.moveTo(xx,yy);else path.lineTo(xx,yy);
            }
            path.close();
            stroke(i%3==0?secondary:primary,Math.max(1,r*.035f),50);c.drawPath(path,p);
            stroke(i%4==0?gold:primary,Math.max(1,r*.009f),200);c.drawPath(path,p);
            if(temple){
                stroke(gold,Math.max(1,r*.006f),150);
                c.drawOval(ox-r*.58f,oy-r*.24f,ox+r*.58f,oy+r*.24f,p);
                stroke(primary,Math.max(1,r*.012f),115);
                c.drawLine(ox-r*.72f,oy-r*.65f,ox-r*.72f,oy+r*1.35f,p);
                c.drawLine(ox+r*.72f,oy-r*.65f,ox+r*.72f,oy+r*1.35f,p);
            }
        }
        stroke(gold,2,180);c.drawCircle(vx,vy,s*.035f,p);
    }
    private void lattice(Canvas c,float cx,float cy,float s,double t,float x,float y){
        // Orthogonal rotations in coordinate planes, then three Fourier basis rows.
        double a=t*.24,b=t*.17;
        double ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b);
        double ct=Math.cos(t*.21+x),st=Math.sin(t*.21+x),cp=Math.cos(.32+y),sp=Math.sin(.32+y);
        for(int i=0;i<roots.length;i++){
            double u=0,v=0,z=0;
            for(int k=0;k<8;k++){
                double q=roots[i][k];
                if(k==0)q=ca*roots[i][0]-sa*roots[i][1];
                if(k==1)q=sa*roots[i][0]+ca*roots[i][1];
                if(k==4)q=cb*roots[i][4]-sb*roots[i][5];
                if(k==5)q=sb*roots[i][4]+cb*roots[i][5];
                u+=q*Math.cos(k*Math.PI/4)/2;
                v+=q*Math.sin(k*Math.PI/4)/2;
                z+=q*Math.cos(k*Math.PI/2)/2;
            }
            double X=ct*u+st*z,Z=-st*u+ct*z,Y=cp*v-sp*Z; Z=sp*v+cp*Z;
            float f=(float)(s*.66/(4.8+Z*.48));
            px[i]=cx+x*s*.05f+(float)X*f;py[i]=cy+y*s*.05f+(float)Y*f;
        }
        int j=0;for(int[] e:edges){lines[j++]=px[e[0]];lines[j++]=py[e[0]];lines[j++]=px[e[1]];lines[j++]=py[e[1]];}
        stroke(primary,Math.max(1,s*.0015f),47);c.drawLines(lines,p);
        for(int i=0;i<roots.length;i++){fill(i%7==0?gold:primary,210);c.drawCircle(px[i],py[i],s*.0035f,p);}
        for(int i=0;i<3;i++){
            c.save();c.rotate((float)(i*60+t*10),cx,cy);
            stroke(i==1?secondary:gold,s*.004f,165);
            c.drawOval(cx-s*.44f,cy-s*.19f,cx+s*.44f,cy+s*.19f,p);c.restore();
        }
    }
    private void spiral(Canvas c,float cx,float cy,float s,double t,float x,float y){
        cx+=x*s*.12f;cy+=y*s*.12f;
        for(int i=239;i>=0;i--){
            double a=i*Geometry.GOLDEN_ANGLE+t*.28;
            double r=Math.sqrt((i+.5)/240.0)*s*.48*(1+.035*Math.sin(t*1.4-i*.04));
            float xx=cx+(float)(r*Math.cos(a)),yy=cy+(float)(r*Math.sin(a));
            float radius=s*(.004f+.011f*i/240);
            fill(i%5==0?secondary:i%2==0?gold:primary,220);
            c.drawCircle(xx,yy,radius,p);
        }
        for(int arm=0;arm<3;arm++){
            path.reset();
            for(int i=0;i<180;i++){
                double f=i/179.0,a=f*4*Math.PI+arm*2*Math.PI/3+t*.28;
                double r=s*.017*Math.exp(3.35*f);
                float xx=cx+(float)(r*Math.cos(a)),yy=cy+(float)(r*Math.sin(a));
                if(i==0)path.moveTo(xx,yy);else path.lineTo(xx,yy);
            }
            stroke(arm==1?secondary:gold,s*.005f,170);c.drawPath(path,p);
        }
    }
}

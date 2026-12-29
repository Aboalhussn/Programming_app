package com.mrhabzbz.skillforge;

import android.content.pm.ActivityInfo;
import android.graphics.Color;
import android.os.Bundle;
import android.view.KeyEvent;
import android.view.View;
import android.view.ViewGroup;
import android.webkit.WebChromeClient;
import android.widget.FrameLayout;
import androidx.activity.OnBackPressedCallback;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import com.getcapacitor.Bridge;
import com.getcapacitor.BridgeActivity;
import com.getcapacitor.BridgeWebChromeClient;

/**
 * The app is portrait-only (see AndroidManifest, patched by scripts/patch-android.mjs).
 * The one exception: a video opened full screen turns to landscape, and goes back to portrait when closed.
 */
public class MainActivity extends BridgeActivity {

    private FullscreenVideoClient videoClient;

    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(ProgressFilePlugin.class);
        super.onCreate(savedInstanceState);
        if (getBridge() != null) {
            videoClient = new FullscreenVideoClient(getBridge());
            getBridge().getWebView().setWebChromeClient(videoClient);
        }
    }

    // The full-screen web view can swallow the back key before the back dispatcher sees it, so catch it first.
    @Override
    public boolean dispatchKeyEvent(KeyEvent event) {
        if (event.getKeyCode() == KeyEvent.KEYCODE_BACK && videoClient != null && videoClient.isOpen()) {
            if (event.getAction() == KeyEvent.ACTION_UP && !event.isCanceled()) videoClient.onHideCustomView();
            return true;
        }
        return super.dispatchKeyEvent(event);
    }

    private class FullscreenVideoClient extends BridgeWebChromeClient {

        private FrameLayout holder;
        private WebChromeClient.CustomViewCallback viewCallback;
        private OnBackPressedCallback backCallback;

        FullscreenVideoClient(Bridge bridge) {
            super(bridge);
        }

        boolean isOpen() {
            return holder != null;
        }

        // Capacitor's own version closes full screen immediately, so super is not called on purpose.
        @Override
        public void onShowCustomView(View view, WebChromeClient.CustomViewCallback callback) {
            if (holder != null) {
                callback.onCustomViewHidden();
                return;
            }
            viewCallback = callback;
            holder = new FrameLayout(MainActivity.this);
            holder.setBackgroundColor(Color.BLACK);
            holder.setKeepScreenOn(true);
            holder.addView(view, new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
            ((ViewGroup) getWindow().getDecorView()).addView(
                holder,
                new ViewGroup.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT)
            );

            setSystemBarsVisible(false);
            setRequestedOrientation(ActivityInfo.SCREEN_ORIENTATION_SENSOR_LANDSCAPE);

            // Added last, so it runs before the app's own back handling: back only leaves full screen.
            backCallback = new OnBackPressedCallback(true) {
                @Override
                public void handleOnBackPressed() {
                    onHideCustomView();
                }
            };
            getOnBackPressedDispatcher().addCallback(MainActivity.this, backCallback);
        }

        @Override
        public void onHideCustomView() {
            if (holder == null) return;
            FrameLayout closing = holder;
            WebChromeClient.CustomViewCallback callback = viewCallback;
            holder = null;
            viewCallback = null;
            backCallback.remove();
            backCallback = null;

            closing.removeAllViews();
            ((ViewGroup) getWindow().getDecorView()).removeView(closing);
            setSystemBarsVisible(true);
            setRequestedOrientation(ActivityInfo.SCREEN_ORIENTATION_PORTRAIT);
            callback.onCustomViewHidden();
        }

        private void setSystemBarsVisible(boolean visible) {
            WindowInsetsControllerCompat bars = WindowCompat.getInsetsController(getWindow(), getWindow().getDecorView());
            if (visible) {
                bars.show(WindowInsetsCompat.Type.systemBars());
            } else {
                bars.setSystemBarsBehavior(WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
                bars.hide(WindowInsetsCompat.Type.systemBars());
            }
        }
    }
}

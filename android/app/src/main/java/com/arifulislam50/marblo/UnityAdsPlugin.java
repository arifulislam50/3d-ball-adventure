package com.arifulislam50.marblo;

import android.app.Activity;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.unity3d.ads.IUnityAdsInitializationListener;
import com.unity3d.ads.IUnityAdsLoadListener;
import com.unity3d.ads.IUnityAdsShowListener;
import com.unity3d.ads.UnityAds;
import com.unity3d.ads.UnityAdsShowOptions;

import java.util.HashSet;
import java.util.Set;

/**
 * Small bridge between the web game and the Unity Ads SDK.
 * JS calls: init({gameId, testMode, placements}), isReady({placement}), show({placement}).
 */
@CapacitorPlugin(name = "UnityAdsBridge")
public class UnityAdsPlugin extends Plugin {

    private final Set<String> loaded = java.util.Collections.synchronizedSet(new HashSet<>());
    private final Set<String> loading = java.util.Collections.synchronizedSet(new HashSet<>());
    private boolean initialized = false;

    @PluginMethod
    public void init(PluginCall call) {
        String gameId = call.getString("gameId", "");
        boolean testMode = Boolean.TRUE.equals(call.getBoolean("testMode", false));
        final String[] placements = toArray(call);
        if (gameId == null || gameId.isEmpty()) { call.reject("no game id"); return; }
        if (initialized) { for (String p : placements) load(p); call.resolve(); return; }
        UnityAds.initialize(getContext().getApplicationContext(), gameId, testMode, new IUnityAdsInitializationListener() {
            @Override public void onInitializationComplete() {
                initialized = true;
                for (String p : placements) load(p);
                JSObject r = new JSObject(); r.put("ok", true); notifyListeners("adsReady", r);
            }
            @Override public void onInitializationFailed(UnityAds.UnityAdsInitializationError error, String message) {
                JSObject r = new JSObject(); r.put("ok", false); r.put("error", message); notifyListeners("adsReady", r);
            }
        });
        call.resolve();
    }

    private String[] toArray(PluginCall call) {
        try {
            com.getcapacitor.JSArray a = call.getArray("placements");
            if (a == null) return new String[0];
            String[] out = new String[a.length()];
            for (int i = 0; i < a.length(); i++) out[i] = a.getString(i);
            return out;
        } catch (Exception e) { return new String[0]; }
    }

    private void load(final String placement) {
        if (!initialized || loaded.contains(placement) || loading.contains(placement)) return;
        loading.add(placement);
        UnityAds.load(placement, new IUnityAdsLoadListener() {
            @Override public void onUnityAdsAdLoaded(String placementId) {
                loading.remove(placementId); loaded.add(placementId);
                JSObject r = new JSObject(); r.put("placement", placementId); r.put("ok", true); notifyListeners("adLoad", r);
            }
            @Override public void onUnityAdsFailedToLoad(String placementId, UnityAds.UnityAdsLoadError error, String message) {
                loading.remove(placementId);
                JSObject r = new JSObject(); r.put("placement", placementId); r.put("ok", false); r.put("error", error + ": " + message); notifyListeners("adLoad", r);
            }
        });
    }

    /** Called by the game on menus / result screens (not during a run). */
    @PluginMethod
    public void preload(PluginCall call) {
        final String[] placements = toArray(call);
        Activity act = getActivity();
        if (act != null) act.runOnUiThread(() -> { for (String p : placements) load(p); });
        call.resolve();
    }

    @PluginMethod
    public void isReady(PluginCall call) {
        String p = call.getString("placement", "");
        JSObject r = new JSObject(); r.put("ready", loaded.contains(p));
        call.resolve(r);
    }

    @PluginMethod
    public void show(final PluginCall call) {
        final String placement = call.getString("placement", "");
        final Activity act = getActivity();
        if (!initialized || !loaded.contains(placement) || act == null) {
            JSObject r = new JSObject(); r.put("shown", false); r.put("completed", false);
            call.resolve(r); return;
        }
        loaded.remove(placement);
        act.runOnUiThread(() -> UnityAds.show(act, placement, new UnityAdsShowOptions(), new IUnityAdsShowListener() {
            @Override public void onUnityAdsShowFailure(String placementId, UnityAds.UnityAdsShowError error, String message) {
                JSObject r = new JSObject(); r.put("shown", false); r.put("completed", false); call.resolve(r);
            }
            @Override public void onUnityAdsShowStart(String placementId) { }
            @Override public void onUnityAdsShowClick(String placementId) { }
            @Override public void onUnityAdsShowComplete(String placementId, UnityAds.UnityAdsShowCompletionState state) {
                JSObject r = new JSObject(); r.put("shown", true);
                r.put("completed", state == UnityAds.UnityAdsShowCompletionState.COMPLETED);
                call.resolve(r);
            }
        }));
    }
}

package com.mrhabzbz.skillforge;

import android.app.Activity;
import android.content.ClipData;
import android.content.Intent;
import android.net.Uri;
import androidx.activity.result.ActivityResult;
import androidx.core.content.FileProvider;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.ActivityCallback;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.io.File;
import java.io.FileOutputStream;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;

/** Saves or shares the progress file. A web view cannot download generated files by itself. */
@CapacitorPlugin(name = "ProgressFile")
public class ProgressFilePlugin extends Plugin {

    private static final String MIME = "application/json";

    @PluginMethod
    public void save(PluginCall call) {
        Intent intent = new Intent(Intent.ACTION_CREATE_DOCUMENT);
        intent.addCategory(Intent.CATEGORY_OPENABLE);
        intent.setType(MIME);
        intent.putExtra(Intent.EXTRA_TITLE, call.getString("name", "SkillForge.json"));
        startActivityForResult(call, intent, "saved");
    }

    @ActivityCallback
    private void saved(PluginCall call, ActivityResult result) {
        if (call == null) return;
        Uri uri = result.getData() == null ? null : result.getData().getData();
        if (result.getResultCode() != Activity.RESULT_OK || uri == null) {
            finish(call, false);
            return;
        }
        try (OutputStream out = getContext().getContentResolver().openOutputStream(uri, "wt")) {
            out.write(bytes(call));
        } catch (Exception e) {
            call.reject("Could not write the file", e);
            return;
        }
        finish(call, true);
    }

    @PluginMethod
    public void share(PluginCall call) {
        try {
            File file = new File(getContext().getCacheDir(), new File(call.getString("name", "SkillForge.json")).getName());
            try (OutputStream out = new FileOutputStream(file)) {
                out.write(bytes(call));
            }
            Uri uri = FileProvider.getUriForFile(getContext(), getContext().getPackageName() + ".fileprovider", file);
            Intent intent = new Intent(Intent.ACTION_SEND);
            intent.setType(MIME);
            intent.putExtra(Intent.EXTRA_STREAM, uri);
            intent.setClipData(ClipData.newRawUri(null, uri));
            intent.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
            getActivity().startActivity(Intent.createChooser(intent, null));
            finish(call, true);
        } catch (Exception e) {
            call.reject("Could not share the file", e);
        }
    }

    private static byte[] bytes(PluginCall call) {
        return call.getString("text", "").getBytes(StandardCharsets.UTF_8);
    }

    private static void finish(PluginCall call, boolean done) {
        JSObject r = new JSObject();
        r.put("done", done);
        call.resolve(r);
    }
}

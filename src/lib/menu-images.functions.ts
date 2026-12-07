import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

// Signs a menu photo only when a menu item actually uses that file.
export const getMenuImageUrl = createServerFn({ method: "GET" })
  .inputValidator((d) => z.object({ path: z.string().min(1).max(500) }).parse(d))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: item } = await supabaseAdmin
      .from("menu_items")
      .select("id")
      .eq("image_url", data.path)
      .limit(1)
      .maybeSingle();
    if (!item) return { url: null as string | null };
    const { data: signed } = await supabaseAdmin.storage
      .from("menu-images")
      .createSignedUrl(data.path, 60 * 60);
    return { url: signed?.signedUrl ?? null };
  });

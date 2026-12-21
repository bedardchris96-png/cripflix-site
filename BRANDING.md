# Premiere branding

The portal runs separately from the GitHub Pages bookmark. This Worker adds the Premiere header through the public stylesheet and serves the same-origin SVG. It does not handle member pages. The portal can keep its original stylesheet if the Worker is removed.

Run `node --test premiere.test.mjs` and `wrangler deploy --dry-run` before deployment. Confirm free Workers coverage before enabling routes. Deploy using `wrangler deploy` from this directory. Check the logo URL, the stylesheet with its version query, and the header on narrow and wide displays.

To roll back or retire this overlay after the portal adopts the logo directly, remove the portal.css route first, then the SVG route listed in wrangler.toml. Verify the origin stylesheet loads and the header link still works. Do not change the portal tunnel or DNS.

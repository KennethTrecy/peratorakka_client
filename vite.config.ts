import type { UserConfig } from "vite"

import { resolve } from "path"
import adapter from "@sveltejs/adapter-cloudflare"
import { vitePreprocess } from "@sveltejs/vite-plugin-svelte"
import { sveltekit } from "@sveltejs/kit/vite"

const configuration: UserConfig = {
	"plugins": [
		sveltekit({
			preprocess: [vitePreprocess()],
			adapter: adapter(),
			alias: {
				"+/*": resolve("./src/types"),
				"#/*": resolve("./src/constants"),
				"$/*": resolve("./src/components/public"),
				"%/*": resolve("./src/components/private"),
				"!/*": resolve("./src/components/third-party"),
				"@/*": resolve("./src"),
				"~/*": resolve("./t")
			}
		})
	],
	"server": {
		"port": Number(process.env.PORT || "6014"),
		// Serve the static files of the directory to every origin. The markup
		// requests them without an origin of their own, so nothing breaks here.
		"cors": {
			// Replace the star by the address of the proxy if it rejects the
			// echoed origin. The address must include the protocol.
			"origin": "*"
		},
		// The websocket reaches the same port through the proxy. Its origin has
		// to be named together with the protocol as well.
		"hmr": {
			"clientPort": 6014,
			"port": 6014,
			"host": "localhost",
			"protocol": "ws"
		}
	},
	"test": {
		"include": [ "src/**/*.spec.ts" ]
	}
}

export default configuration

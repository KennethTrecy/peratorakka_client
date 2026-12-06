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

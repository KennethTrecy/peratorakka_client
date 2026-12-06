import { defineEnvVars } from "@sveltejs/kit/env"

export const variables = defineEnvVars({
	PUBLIC_PRODUCTION_SERVER_CHOICES: { public: true, static: true }
});

import type { Reroute } from '@sveltejs/kit';
import { isExperienceHost } from '$lib/site';

export const reroute: Reroute = ({ url }) => {
	if (isExperienceHost(url.hostname) && url.pathname === '/') {
		return '/experience';
	}
};
